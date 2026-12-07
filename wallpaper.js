/* Cursor-driven fluid: velocity advection, pressure projection, vorticity and dye.
   Self-contained Canvas renderer; no WebGL, downloads or external libraries. */
(()=>{
  const canvas=document.createElement('canvas');canvas.id='wallpaper';canvas.setAttribute('aria-hidden','true');document.body.prepend(canvas);
  const ctx=canvas.getContext('2d',{alpha:false});if(!ctx)return;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let W,H,N,u,v,u0,v0,dye,dye0,curl,pressure,p0,div,pixels;
  let frame=0,last=0,paused=false,previous=null,idle=0;
  const queue=[];
  const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
  function resize(){
    const aspect=innerWidth/innerHeight;H=innerWidth<600?128:144;W=Math.round(H*aspect);W=Math.min(W,360);N=W*H;
    canvas.width=W;canvas.height=H;
    [u,v,u0,v0,dye,dye0,curl,pressure,p0,div]=Array.from({length:10},()=>new Float32Array(N));pixels=ctx.createImageData(W,H);
    previous=null;queue.length=0;idle=0;draw();
  }
  function sample(a,x,y){x=clamp(x,.5,W-1.5);y=clamp(y,.5,H-1.5);const ix=x|0,iy=y|0,sx=x-ix,sy=y-iy,i=ix+iy*W;return (a[i]*(1-sx)+a[i+1]*sx)*(1-sy)+(a[i+W]*(1-sx)+a[i+W+1]*sx)*sy;}
  function splat(s){
    const x=s.x*W,y=s.y*H,r=H*.027,range=Math.ceil(r*3),vx=clamp(s.dx*W*22,-230,230),vy=clamp(s.dy*H*22,-230,230);
    for(let j=Math.max(1,Math.floor(y-range));j<Math.min(H-1,y+range);j++)for(let i=Math.max(1,Math.floor(x-range));i<Math.min(W-1,x+range);i++){
      const k=i+j*W,dx=i-x,dy=j-y,a=Math.exp(-(dx*dx+dy*dy)/(r*r));
      u[k]+=vx*a;v[k]+=vy*a;dye[k]=Math.min(3,dye[k]+a*.95);
    }
  }
  function step(dt){
    while(queue.length)splat(queue.shift());
    // Transport velocity using its own flow field.
    for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const k=x+y*W;u0[k]=sample(u,x-u[k]*dt,y-v[k]*dt)*.992;v0[k]=sample(v,x-u[k]*dt,y-v[k]*dt)*.992;}
    [u,u0]=[u0,u];[v,v0]=[v0,v];
    // Restore small eddies that numerical advection would otherwise smooth out.
    for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const k=x+y*W;curl[k]=(v[k+1]-v[k-1]-u[k+W]+u[k-W])*.5;}
    for(let y=2;y<H-2;y++)for(let x=2;x<W-2;x++){
      const k=x+y*W,gx=(Math.abs(curl[k+1])-Math.abs(curl[k-1]))*.5,gy=(Math.abs(curl[k+W])-Math.abs(curl[k-W]))*.5,n=Math.hypot(gx,gy)+.0001;
      u[k]=clamp(u[k]+gy/n*curl[k]*dt*11,-260,260);v[k]=clamp(v[k]-gx/n*curl[k]*dt*11,-260,260);
    }
    // Solve pressure so splats form rolling, approximately incompressible plumes.
    pressure.fill(0);p0.fill(0);
    for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const k=x+y*W;div[k]=-.5*(u[k+1]-u[k-1]+v[k+W]-v[k-W]);}
    for(let pass=0;pass<14;pass++){
      for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const k=x+y*W;p0[k]=(div[k]+pressure[k-1]+pressure[k+1]+pressure[k-W]+pressure[k+W])*.25;}
      [pressure,p0]=[p0,pressure];
    }
    for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const k=x+y*W;u[k]-=.5*(pressure[k+1]-pressure[k-1]);v[k]-=.5*(pressure[k+W]-pressure[k-W]);}
    // Advect purple dye; trails linger, curl and fade after the cursor stops.
    const fade=Math.exp(-dt*.27);
    for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const k=x+y*W;dye0[k]=Math.max(0,sample(dye,x-u[k]*dt,y-v[k]*dt)*fade-.00008);}
    [dye,dye0]=[dye0,dye];
  }
  function draw(){
    const bytes=pixels.data;
    for(let i=0;i<N;i++){
      const a=1-Math.exp(-dye[i]*1.35),hot=Math.pow(a,3),soft=Math.sqrt(a),k=i*4;
      bytes[k]=8+54*soft+54*hot;bytes[k+1]=2+13*a+50*hot;bytes[k+2]=17+80*soft+113*hot;bytes[k+3]=255;
    }
    ctx.putImageData(pixels,0,0);
  }
  function animate(now){
    frame=0;if(document.hidden||paused||reduced.matches)return;
    if(now-last>=32){const dt=Math.min((now-last)/1000,.04);last=now;if(queue.length)idle=0;else idle+=dt;if(idle<24){step(dt);draw();}}
    frame=requestAnimationFrame(animate);
  }
  function start(){cancelAnimationFrame(frame);last=performance.now();if(!paused&&!document.hidden&&!reduced.matches)frame=requestAnimationFrame(animate)}
  window.addEventListener('pointermove',e=>{
    if(paused||reduced.matches||e.pointerType==='touch'&&!e.buttons)return;
    const x=e.clientX/innerWidth,y=e.clientY/innerHeight;
    if(previous){const dx=x-previous.x,dy=y-previous.y;if(Math.abs(dx)+Math.abs(dy)>.0002){const n=Math.min(18,Math.max(1,Math.ceil(Math.hypot(dx*W,dy*H)/2)));for(let j=1;j<=n;j++)queue.push({x:previous.x+dx*j/n,y:previous.y+dy*j/n,dx:dx/n,dy:dy/n});if(queue.length>100)queue.splice(0,queue.length-100);}}
    previous={x,y};
  },{passive:true});
  document.addEventListener('pointerleave',()=>previous=null);
  window.addEventListener('blur',()=>previous=null);
  window.addEventListener('resize',resize);
  document.addEventListener('visibilitychange',()=>{previous=null;start()});reduced.addEventListener('change',()=>{previous=null;start()});
  window.toggleWallpaper=()=>{paused=!paused;previous=null;start();return !paused};
  resize();start();
})();
