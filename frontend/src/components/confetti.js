export function burstConfetti(canvas){
  if(!canvas) return;
  const ctx = canvas.getContext('2d');
  const w = canvas.width = window.innerWidth;
  const h = canvas.height = window.innerHeight;
  const pieces = [];
  for(let i=0;i<30;i++){
    pieces.push({
      x: w/2, y: h/3,
      vx: (Math.random()-0.5)*8,
      vy: (Math.random()-1.5)*8,
      size: 6+Math.random()*6,
      color: ['#16a34a','#34d399','#f59e0b','#f97316'][Math.floor(Math.random()*4)]
    });
  }
  let t=0;
  function draw(){
    ctx.clearRect(0,0,w,h);
    t++;
    for(const p of pieces){
      p.x += p.vx;
      p.y += p.vy + t*0.02;
      p.vy += 0.15;
      ctx.fillStyle = p.color;
      ctx.fillRect(p.x,p.y,p.size,p.size);
    }
    if(t<60) requestAnimationFrame(draw);
    else ctx.clearRect(0,0,w,h);
  }
  draw();
}
