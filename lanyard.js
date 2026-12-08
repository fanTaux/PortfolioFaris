import * as THREE from 'https://esm.sh/three@0.170.0';

const canvas = document.querySelector('#lanyard-canvas');
if (canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
  camera.position.set(0, 0, 9.5);
  scene.add(new THREE.HemisphereLight(0xdbeafe, 0x111827, 2.1));
  const key = new THREE.DirectionalLight(0xffffff, 3.2); key.position.set(3,5,6); scene.add(key);
  const rim = new THREE.PointLight(0x38bdf8, 24, 12); rim.position.set(-3,1,3); scene.add(rim);
  const fill = new THREE.PointLight(0x818cf8, 12, 10); fill.position.set(3,-2,2); scene.add(fill);

  function makeCardTexture(back=false) {
    const c=document.createElement('canvas'); c.width=1024; c.height=1536;
    const g=c.getContext('2d'), bg=g.createLinearGradient(0,0,1024,1536);
    bg.addColorStop(0,'#0f172a'); bg.addColorStop(1,'#111827'); g.fillStyle=bg; g.fillRect(0,0,1024,1536);
    if(!back) {
      g.strokeStyle='rgba(148,163,184,.075)'; g.lineWidth=2;
      for(let x=0;x<1024;x+=64){g.beginPath();g.moveTo(x,0);g.lineTo(x,1536);g.stroke();}
      for(let y=0;y<1536;y+=64){g.beginPath();g.moveTo(0,y);g.lineTo(1024,y);g.stroke();}
      const glow=g.createRadialGradient(800,180,10,800,180,650);glow.addColorStop(0,'rgba(37,99,235,.30)');glow.addColorStop(1,'rgba(37,99,235,0)');g.fillStyle=glow;g.fillRect(0,0,1024,1536);
      g.textAlign='center';g.fillStyle='#60a5fa';g.font='700 30px Arial';g.fillText('PERSONAL IDENTITY',512,100);
      g.fillStyle='#1e293b';g.beginPath();g.roundRect(362,170,300,300,42);g.fill();g.strokeStyle='rgba(96,165,250,.8)';g.lineWidth=5;g.stroke();
      g.fillStyle='#64748b';g.beginPath();g.arc(512,278,65,0,Math.PI*2);g.fill();g.beginPath();g.ellipse(512,430,112,65,Math.PI,0,Math.PI);g.fill();
      g.fillStyle='#f8fafc';g.font='800 66px Arial';g.fillText('Faris Arinanta',512,650);
      g.fillStyle='#a5b4fc';g.font='34px Arial';g.fillText('Embedded Systems & IoT',512,720);g.fillText('Engineer',512,765);
      g.fillStyle='#60a5fa';g.font='700 38px Arial';g.fillText('FILKOM UB',512,900);
      g.fillStyle='#1e293b';g.beginPath();g.roundRect(355,1050,314,90,45);g.fill();g.fillStyle='#22c55e';g.beginPath();g.arc(405,1095,13,0,Math.PI*2);g.fill();
      g.fillStyle='#86efac';g.font='700 30px Arial';g.fillText('AVAILABLE',530,1107);g.fillStyle='#64748b';g.font='24px Arial';g.fillText('ENGINEERING THE FUTURE',512,1420);
    } else {
      g.strokeStyle='rgba(96,165,250,.25)';g.lineWidth=3;for(let i=0;i<8;i++)g.strokeRect(100+i*35,180+i*35,824-i*70,1170-i*70);
      g.textAlign='center';g.fillStyle='#60a5fa';g.font='700 38px Arial';g.fillText('ACCESS PASS // 2026',512,260);
      let x=220;for(let i=0;i<70;i++){const w=3+(i*7%9);g.fillStyle='#f8fafc';g.fillRect(x,650,w,180);x+=w+5;if(x>800)break;}
      g.fillStyle='#94a3b8';g.font='26px Arial';g.fillText('PORTFOLIO • FARIS ARINANTA',512,930);g.fillText('EMBEDDED SYSTEMS & IoT',512,990);
    }
    const tex=new THREE.CanvasTexture(c);tex.colorSpace=THREE.SRGBColorSpace;tex.anisotropy=8;return tex;
  }
  const front=makeCardTexture(), back=makeCardTexture(true);
  const metal=new THREE.MeshStandardMaterial({color:0xcbd5e1,metalness:.95,roughness:.19});
  const edge=new THREE.MeshPhysicalMaterial({color:'#cbd5e1',metalness:.45,roughness:.28});
  const materials=[edge,edge,edge,edge,
    new THREE.MeshPhysicalMaterial({map:front,roughness:.3,metalness:.08,clearcoat:1,clearcoatRoughness:.15}),
    new THREE.MeshPhysicalMaterial({map:back,roughness:.34,metalness:.08,clearcoat:1})];
  const card=new THREE.Group();card.position.set(0,-.9,0);scene.add(card);
  card.add(new THREE.Mesh(new THREE.BoxGeometry(1.32,1.98,.075),materials));
  const border=new THREE.Mesh(new THREE.BoxGeometry(1.27,1.93,.008),new THREE.MeshBasicMaterial({color:0x60a5fa,transparent:true,opacity:.16}));border.position.z=.041;card.add(border);
  const clip=new THREE.Mesh(new THREE.BoxGeometry(.34,.13,.11),metal);clip.position.set(0,1.04,0);card.add(clip);
  const ring=new THREE.Mesh(new THREE.TorusGeometry(.105,.023,16,40),metal);ring.position.set(0,1.17,0);ring.rotation.x=Math.PI/2;card.add(ring);
  const pin=new THREE.Mesh(new THREE.CylinderGeometry(.035,.035,.13,24),metal);pin.position.set(0,1.31,0);card.add(pin);

  // Verlet rope with five linked points: fixed anchor plus four moving segments.
  const count=5,rest=.39,anchor=new THREE.Vector3(0,1.85,0);
  const points=Array.from({length:count},(_,i)=>({p:new THREE.Vector3(0,1.85-i*.39,0),old:new THREE.Vector3(0,1.85-i*.39,0)}));
  const ropePositions=new Float32Array(count*3),stitchPositions=new Float32Array(count*3);
  const ropeGeometry=new THREE.BufferGeometry(),stitchGeometry=new THREE.BufferGeometry();
  ropeGeometry.setAttribute('position',new THREE.BufferAttribute(ropePositions,3));
  stitchGeometry.setAttribute('position',new THREE.BufferAttribute(stitchPositions,3));
  scene.add(new THREE.Line(ropeGeometry,new THREE.LineBasicMaterial({color:0x18181b})));
  scene.add(new THREE.Line(stitchGeometry,new THREE.LineBasicMaterial({color:0xd4d4d8,transparent:true,opacity:.9})));
  const labelCanvas=document.createElement('canvas');labelCanvas.width=512;labelCanvas.height=128;
  const lc=labelCanvas.getContext('2d');lc.fillStyle='#18181b';lc.fillRect(0,0,512,128);lc.fillStyle='#f8fafc';lc.font='bold 27px Arial';lc.textAlign='center';lc.fillText('PORTFOLIO • 2026 •',256,78);
  const labelTexture=new THREE.CanvasTexture(labelCanvas);labelTexture.colorSpace=THREE.SRGBColorSpace;
  const strapLabel=new THREE.Mesh(new THREE.PlaneGeometry(.72,.18),new THREE.MeshBasicMaterial({map:labelTexture,side:THREE.DoubleSide}));scene.add(strapLabel);

  let dragging=false,pointerId=null;
  const lastPointer=new THREE.Vector3(),dragVelocity=new THREE.Vector3(),cardVelocity=new THREE.Vector3();
  const raycaster=new THREE.Raycaster(),ndc=new THREE.Vector2(),plane=new THREE.Plane(new THREE.Vector3(0,0,1),0),hit=new THREE.Vector3(),offset=new THREE.Vector3();
  const cardTarget=new THREE.Vector3(0,-.9,0);
  function resize(){const w=canvas.clientWidth||400,h=canvas.clientHeight||470;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();}
  const observer=new ResizeObserver(resize);observer.observe(canvas.parentElement);resize();
  function pointerWorld(e){const r=canvas.getBoundingClientRect();ndc.set(((e.clientX-r.left)/r.width)*2-1,-((e.clientY-r.top)/r.height)*2+1);raycaster.setFromCamera(ndc,camera);return raycaster.ray.intersectPlane(plane,hit)?hit.clone():null;}
  function down(e){const p=pointerWorld(e);if(!p)return;const box=new THREE.Box3().setFromObject(card);if(!box.containsPoint(p)&&p.distanceTo(card.position)>.9)return;dragging=true;pointerId=e.pointerId;canvas.setPointerCapture(pointerId);offset.copy(p).sub(card.position);lastPointer.copy(p);dragVelocity.set(0,0,0);canvas.style.cursor='grabbing';e.preventDefault();}
  function move(e){if(!dragging||e.pointerId!==pointerId)return;const p=pointerWorld(e);if(!p)return;dragVelocity.copy(p).sub(lastPointer).multiplyScalar(60).clampLength(0,8);lastPointer.copy(p);cardTarget.copy(p).sub(offset);e.preventDefault();}
  function up(e){if(!dragging||(pointerId!==null&&e.pointerId!==pointerId))return;dragging=false;pointerId=null;cardVelocity.copy(dragVelocity);canvas.style.cursor='grab';}
  canvas.addEventListener('pointerdown',down);canvas.addEventListener('pointermove',move);canvas.addEventListener('pointerup',up);canvas.addEventListener('pointercancel',up);
  canvas.addEventListener('lostpointercapture',()=>{dragging=false;canvas.style.cursor='grab';});
  function solveRope(dt){
    for(let i=1;i<count;i++){const q=points[i],v=q.p.clone().sub(q.old).multiplyScalar(.992);q.old.copy(q.p);q.p.add(v).addScaledVector(new THREE.Vector3(0,-9.8,0),dt*dt);}
    for(let k=0;k<9;k++){points[0].p.copy(anchor);for(let i=0;i<count-1;i++){const a=points[i].p,b=points[i+1].p,d=b.clone().sub(a),len=d.length()||.0001,c=d.multiplyScalar((len-rest)/len);if(i===0)b.sub(c);else{a.addScaledVector(c,.5);b.addScaledVector(c,-.5);}}points[count-1].p.copy(card.position).add(new THREE.Vector3(0,1.32,0));}
  }
  function updateRope(){points.forEach((q,i)=>{ropePositions.set([q.p.x,q.p.y,q.p.z],i*3);stitchPositions.set([q.p.x+.025,q.p.y,q.p.z+.012],i*3);});ropeGeometry.attributes.position.needsUpdate=true;ropeGeometry.computeBoundingSphere();stitchGeometry.attributes.position.needsUpdate=true;stitchGeometry.computeBoundingSphere();strapLabel.position.copy(points[2].p);strapLabel.position.x+=.03;strapLabel.position.z+=.03;strapLabel.quaternion.copy(camera.quaternion);}
  let lastTime=0;
  function animate(t){requestAnimationFrame(animate);const dt=Math.min((t-lastTime)/1000||1/60,1/30);lastTime=t;
    if(!dragging){const spring=cardTarget.clone().sub(card.position).multiplyScalar(8*dt);cardVelocity.add(spring).multiplyScalar(Math.pow(.985,dt*60));card.position.addScaledVector(cardVelocity,dt);cardVelocity.y-=1.5*dt;if(card.position.y< -1.7){card.position.y=-1.7;cardVelocity.y=Math.abs(cardVelocity.y)*.12;cardVelocity.x*=.8;}cardTarget.lerp(new THREE.Vector3(0,-.9,0),.015);}
    else{card.position.lerp(cardTarget,Math.min(1,dt*22));cardVelocity.set(0,0,0);}
    const motion=card.position.clone().sub(new THREE.Vector3(0,-.9,0));
    card.rotation.z=THREE.MathUtils.damp(card.rotation.z,THREE.MathUtils.clamp(-motion.x*.28,-.65,.65),5,dt);
    card.rotation.y=THREE.MathUtils.damp(card.rotation.y,THREE.MathUtils.clamp(cardVelocity.x*.045,-.5,.5),4,dt);
    card.rotation.x=THREE.MathUtils.damp(card.rotation.x,THREE.MathUtils.clamp(cardVelocity.y*.025,-.3,.3),4,dt);
    points[count-1].p.copy(card.position).add(new THREE.Vector3(0,1.32,0));solveRope(dt);updateRope();renderer.render(scene,camera);
  }
  canvas.style.cursor='grab';requestAnimationFrame(animate);
  window.addEventListener('beforeunload',()=>{observer.disconnect();renderer.dispose();front.dispose();back.dispose();labelTexture.dispose();});
}
