// Metres from the button, positive y towards the thrower. Fixed 120 Hz integration.
const dt=1/120, radius=.145, drag=.32, hack=9, house=1.83
function delivery(team,line,weight,turn){
  const v=Math.sqrt(2*drag*weight), a=Math.atan(line/hack)
  return {team,x:0,y:hack,vx:v*Math.sin(a),vy:-v*Math.cos(a),spin:turn,angle:0}
}
function glide(s,brush){
  const v=Math.hypot(s.vx,s.vy)
  if(!v)return
  const speed=Math.max(0,v-drag*dt*(1-.245*brush))
  // Side force grows relative to forward motion as the stone slows.
  const theta=dt*.106*s.spin*(1-.67*brush)/(.46+v*v)
  const u=s.vx*Math.cos(theta)-s.vy*Math.sin(theta)
  s.vy=(s.vx*Math.sin(theta)+s.vy*Math.cos(theta))*speed/v
  s.vx=u*speed/v
  s.angle+=dt*s.spin*1.65
  s.spin*=1-.065*dt
  s.x+=s.vx*dt
  s.y+=s.vy*dt
}
function collide(a,b){
  const dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)
  if(d>=2*radius||!d)return 0
  const x=dx/d,y=dy/d,p=(2*radius-d)/2
  a.x-=x*p;a.y-=y*p;b.x+=x*p;b.y+=y*p
  const impulse=.955*((a.vx-b.vx)*x+(a.vy-b.vy)*y)
  if(impulse<=0)return 0
  a.vx-=x*impulse;a.vy-=y*impulse;b.vx+=x*impulse;b.vy+=y*impulse
  a.touched=b.touched=true
  b.spin+=a.spin*.07;a.spin*=.78
  return impulse
}
function advance(rocks,active,brush,hit){
  for(const s of rocks)glide(s,s===active?brush:0)
  for(let i=0;i<rocks.length;i++)for(let j=i+1;j<rocks.length;j++){
    const strength=collide(rocks[i],rocks[j])
    if(strength>.04&&hit)hit(rocks[i],rocks[j],strength)
  }
  for(let i=rocks.length-1;i>=0;i--){
    const s=rocks[i]
    if(Math.abs(s.x)>2.23-radius||s.y< -house-radius||s.y>hack+.1)rocks.splice(i,1)
  }
  if(rocks.some(s=>s.vx||s.vy))return true
  if(active.y>4-radius&&!active.touched&&rocks.includes(active))rocks.splice(rocks.indexOf(active),1)
  return false
}
function pathFor(shot){
  const s=delivery(0,shot.line,shot.weight,shot.turn),points=[]
  for(let i=0;s.vx||s.vy;i++){
    glide(s,0)
    if(i%10===0)points.push({...s})
  }
  points.push(s)
  return points
}
function target(x,y,turn,extra=0){
  const weight=Math.hypot(x,hack-y)+extra
  const path=pathFor({weight,turn,line:0})
  const stop=path.at(-1)
  let angle=Math.atan2(x,hack-y)-Math.atan2(stop.x,hack-stop.y)
  if(extra){
    const impact=path.find(s=>s.y<=y)||stop
    angle=Math.atan2(x,hack-y)-Math.atan2(impact.x,hack-impact.y)
  }
  return {line:clamp(hack*Math.tan(angle),-3.6,3.6),weight:clamp(weight,5.45,14),turn}
}
function clamp(x,a,b){return Math.min(b,Math.max(a,x))}
