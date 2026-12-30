let points,ends,hammer,rocks,thrown,team,phase,shot,active,trail,thinking,held,energy,overlay,brush,flash,notice,elapsed
function newMatch(){
  points=[0,0];ends=[];hammer=1;overlay=null
  startEnd()
}
function startEnd(){
  rocks=[];thrown=0;team=1-hammer
  prepareTurn()
}
function prepareTurn(){
  active=null;trail=[];flash=null;energy=1;held=false;brush=false;elapsed=0
  phase=team?'think':'aim';thinking=1.1
  setShot(team?planOpponent(rocks,thrown):target(0,0,1))
}
let preview
function setShot(next){shot=next;preview=pathFor(shot)}
function launch(){
  if(phase!=='aim'&&phase!=='think')return
  active=delivery(team,shot.line,shot.weight,shot.turn)
  rocks.push(active);phase='run';ping(215,.12,.32)
}
function scoreEnd(){
  const {team:winner,count}=standings(rocks)
  ends.push(count?(winner?-count:count):0)
  if(count){points[winner]+=count;hammer=1-winner}
  phase=ends.length>=3&&points[0]!==points[1]?'final':'end'
  ping(count?880:390,.13,.85)
}
function proceed(){
  if(phase==='final')newMatch()
  else if(phase==='end')startEnd()
  else if(phase==='aim')launch()
}
function hit(a,b,strength){
  flash={x:(a.x+b.x)/2,y:(a.y+b.y)/2,life:.29}
  granite(strength)
}
function tick(){
  if(overlay)return
  if(flash)flash.life-=dt
  if(phase==='think'&&(thinking-=dt)<=0)launch()
  if(phase==='settle'&&(thinking-=dt)<=0){
    thrown++
    if(thrown===8)scoreEnd()
    else{team=1-team;prepareTurn()}
  }
  if(phase!=='run')return
  elapsed+=dt
  brush=!team&&held&&energy>0&&rocks.includes(active)&&Math.hypot(active.vx,active.vy)>.03
  if(brush)energy=Math.max(0,energy-dt/2.55)
  if(rocks.includes(active))trail.push({x:active.x,y:active.y,brush})
  if(!advance(rocks,active,brush,hit)){
    brush=false;phase='settle';thinking=1.8
    notice=!rocks.includes(active)?'Out of play':active.touched?'Contact':distance(active)<=house+radius?'In the house':'Guard'
  }
}
newMatch()
