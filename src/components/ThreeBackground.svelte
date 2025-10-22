<script>
  import * as THREE from 'three'; import { onMount, onDestroy } from 'svelte';
  let container, scene, camera, renderer, particles, id; let w,h;
  function init(){
    w=container.clientWidth; h=container.clientHeight;
    scene=new THREE.Scene();
    camera=new THREE.PerspectiveCamera(60,w/h,1,1000); camera.position.z=120;
    renderer=new THREE.WebGLRenderer({antialias:true,alpha:true}); renderer.setPixelRatio(Math.min(2, window.devicePixelRatio||1)); renderer.setSize(w,h); container.appendChild(renderer.domElement);
    const g=new THREE.BufferGeometry(); const n=1200; const pos=new Float32Array(n*3); const spd=new Float32Array(n);
    for(let i=0;i<n;i++){ const r=80+Math.random()*40, th=Math.random()*Math.PI*2, ph=Math.acos(2*Math.random()-1);
      pos[i*3+0]=r*Math.sin(ph)*Math.cos(th); pos[i*3+1]=r*Math.sin(ph)*Math.sin(th); pos[i*3+2]=r*Math.cos(ph); spd[i]=0.002+Math.random()*0.004;
    }
    g.setAttribute('position', new THREE.BufferAttribute(pos,3)); g.setAttribute('speed', new THREE.BufferAttribute(spd,1));
    particles=new THREE.Points(g, new THREE.PointsMaterial({color:0x7cafff,size:1.4,transparent:true,opacity:0.85})); scene.add(particles);
    window.addEventListener('resize', onResize); container.addEventListener('mousemove', onMouse);
    loop();
  }
  function loop(){ id=requestAnimationFrame(loop); const p=particles.geometry.attributes.position, s=particles.geometry.attributes.speed;
    for(let i=0;i<p.count;i++){ const x=p.getX(i), y=p.getY(i), sp=s.getX(i); const nx=x*Math.cos(sp)-y*Math.sin(sp), ny=x*Math.sin(sp)+y*Math.cos(sp); p.setXY(i,nx,ny) }
    p.needsUpdate=true; renderer.render(scene,camera);
  }
  function onResize(){ if(!renderer) return; w=container.clientWidth; h=container.clientHeight; camera.aspect=w/h; camera.updateProjectionMatrix(); renderer.setSize(w,h) }
  function onMouse(e){ const dx=(e.clientX/w-.5)*2, dy=(e.clientY/h-.5)*2; camera.position.x=dx*10; camera.position.y=-dy*10; camera.lookAt(0,0,0) }
  onMount(()=>init()); onDestroy(()=>{ cancelAnimationFrame(id); window.removeEventListener('resize', onResize); if(renderer) renderer.dispose() });
</script>
<style>.three-bg{position:absolute; inset:0; pointer-events:none; z-index:0}</style>
<div bind:this={container} class="three-bg" aria-hidden="true"></div>
