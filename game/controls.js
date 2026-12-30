function toggleSound(){muted=!muted}
function closePanel(){overlay=null}
function beginSweep(){held=true}
function adjustWeight(){setShot({...shot,weight:clamp(5.45+(mx-949)/276*8.55,5.45,14)})}
function curl(turn){setShot({...shot,turn})}
function preset(i){
  const s=preview.at(-1)
  setShot(target(s.x,[2.43,0,clamp(s.y,-1.8,3.8)][i],shot.turn,i===2?4:0))
}
function inside(b){return mx>=b.x&&mx<=b.x+b.w&&my>=b.y&&my<=b.y+b.h}
let sliding=false
function locate(e){
  const r=canvas.getBoundingClientRect()
  mx=(e.clientX-r.left)*1280/r.width;my=(e.clientY-r.top)*800/r.height
}
canvas.onpointermove=e=>{locate(e);if(sliding&&phase==='aim')adjustWeight()}
canvas.onpointerdown=e=>{
  enableSound();locate(e);canvas.setPointerCapture(e.pointerId)
  render()
  const b=buttons.find(inside)
  if(b){sliding=b.action===adjustWeight;b.action();ping();return}
  if(!overlay&&phase==='aim'&&mx>403&&mx<877){
    setShot(target((mx-640)/scale,(my-270)/scale,shot.turn))
    ping()
  }
}
function release(){held=false;sliding=false}
canvas.onpointerup=canvas.onpointercancel=release
window.onblur=()=>{release();if(!overlay&&phase==='run')overlay='pause'}
window.onkeyup=e=>{if(e.code==='Space')held=false}
window.onkeydown=e=>{
  const k=e.code
  if(!['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space','Enter','KeyC','KeyH','KeyM','Escape','KeyP'].includes(k))return
  e.preventDefault();enableSound()
  if(e.repeat&&!k.startsWith('Arrow'))return
  if(k==='KeyM')return toggleSound()
  if(overlay){if(['Escape','KeyP','KeyH','Enter'].includes(k))closePanel();return}
  if(k==='KeyH')overlay='help'
  if(k==='KeyP'||k==='Escape')overlay='pause'
  if(k==='Space'||k==='Enter'){
    if(phase==='run'&&k==='Space')beginSweep()
    else proceed()
    return
  }
  if(phase!=='aim')return
  if(k==='KeyC')curl(-shot.turn)
  if(k.startsWith('Arrow')){
    const step=e.shiftKey ? .12 : .025
    setShot({...shot,line:clamp(shot.line+step*((k==='ArrowRight')-(k==='ArrowLeft')),-3.6,3.6),
      weight:clamp(shot.weight+step*((k==='ArrowUp')-(k==='ArrowDown')),5.45,14)})
  }
}
let prev=performance.now(),bank=0
function frame(now){
  bank+=Math.min(.08,(now-prev)/1000)*(team?3.4:1.85);prev=now
  while(bank>=dt){tick();bank-=dt}
  iceSound(!overlay&&phase==='run'?Math.hypot(active.vx,active.vy):0,!overlay&&brush)
  render();requestAnimationFrame(frame)
}
requestAnimationFrame(frame)
