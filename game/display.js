let buttons=[],mx=-1,my=-1
function panel(x,y,w,h){
  box(x,y,w,h,20,'#081d35ed','#7fddff56')
}
function button(t,x,y,w,h,action,on=false,size=16){
  buttons.push({x,y,w,h,action})
  const hover=mx>x&&mx<x+w&&my>y&&my<y+h
  box(x,y,w,h,10,on?hover?'#afffec':mint:hover?'#30536e':'#18344e',on?null:'#88ceed42')
  label(t,x+w/2,y+h/2+1,size,on?navy:white,'center',800)
}
function consolePanel(){
  button(muted?'Sound off':'Sound on',925,48,119,42,toggleSound)
  button('Ⅱ   Pause',1056,48,118,42,()=>overlay='pause')
  panel(922,162,330,498)
  const aiming=phase==='aim',moving=phase==='run'
  const header=phase==='final'?'Full time':phase==='end'?'End complete':aiming?'Your delivery':phase==='settle'?notice:team?'CPU delivery':brush?'Sweeping':'In motion'
  label('STONE   0'+Math.min(4,Math.floor(thrown/2)+1)+'  /  04',948,198,15,mint)
  label(header,948,240,29)
  stone(1203,222,team,-.5,1.55)
  line(948,274,1226,274,1,'#436078')
  if(aiming||phase==='think'){
    label('Weight',948,305,17)
    label(shot.weight.toFixed(2)+' m',1226,305,19,mint,'right')
    const w=(shot.weight-5.45)/8.55*276
    box(949,335,276,8,4,'#38516a');box(949,335,w,8,4,mint);dot(949+w,339,9,white)
    if(aiming)buttons.push({x:937,y:320,w:301,h:38,action:adjustWeight})
    for(const [i,t] of ['Guard','Draw','Hit'].entries()){
      if(aiming)button(t,948+i*95,365,87,36,()=>preset(i),false,14)
    }
    label('Curl',948,436,17)
    label(aiming?'C':shot.turn>0?'Right':'Left',1226,436,15,dim,'right')
    for(const i of [-1,1])if(aiming)button(i<0?'↶  Left':'Right  ↷',948+(i+1)*72,474,134,45,()=>curl(i),shot.turn===i)
    if(aiming)button('THROW    /    SPACE',948,552,278,72,proceed,true,19)
    else label('Reading the ice…',1087,573,20,mint,'center')
  }else{
    label('Speed',948,319,17,dim)
    label(Math.hypot(active.vx,active.vy).toFixed(2)+' m/s',1226,319,25,white,'right')
    label('Release',948,371,17,dim)
    label(shot.weight.toFixed(2)+' m   '+(shot.turn>0?'↷':'↶'),1226,371,20,white,'right')
    label('Sweep energy',948,448,17)
    label(Math.ceil(energy*100)+'%',1226,448,18,mint,'right')
    box(948,476,278,12,6,'#284760');box(948,476,278*energy,12,6,mint)
    if(!team&&moving)button(brush?'SWEEPING…':'HOLD TO SWEEP',948,548,278,75,beginSweep,true,18)
    else label(moving?'CPU on the ice':'Shot complete',1087,577,20,dim,'center')
  }
  label(aiming?'Click ice to aim   •   Arrows to fine-tune':moving&&!team?'Hold SPACE to carry farther & straighter':'Watch the house',1087,731,16,dim,'center')
}
function drawTrail(Y){
  if(phase==='aim'||phase==='think'){
    g.setLineDash([9,8]);g.beginPath()
    for(const p of preview)g.lineTo(640+p.x*scale,Y(p.y))
    g.strokeStyle='#103054b3';g.lineWidth=3;g.stroke();g.setLineDash([])
    const s=preview.at(-1),x=640+s.x*scale,y=Y(s.y)
    dot(x,y,17,'#ffffff77');g.strokeStyle=colors[team];g.lineWidth=3;g.stroke()
    line(x-9,y,x+9,y,2,navy);line(x,y-9,x,y+9,2,navy)
    const p=preview.find(p=>Y(p.y)<758)
    if(p)stone(640+p.x*scale,Y(p.y),team,-.4,1.35)
  }
  for(let i=1;i<trail.length;i++){
    const a=trail[i-1],b=trail[i],x=640+b.x*scale,y=Y(b.y)
    line(640+a.x*scale,Y(a.y),x,y,b.brush?54:17,b.brush?'#12bfc866':'#639cc341')
    if(b.brush&&i%3===0)line(x-25,y+5,x+25,y-5,2,'#ffffffcb')
  }
}
function broom(x,y,d){
  g.save();g.translate(x+d*(28+22*Math.sin(elapsed*22)),y-45);g.rotate(d*.44)
  box(-4,-116,8,114,4,'#10334d');box(-3,-99,6,43,3,mint)
  box(-22,-7,44,15,4,navy);box(-20,1,40,6,2,'#ff8255')
  for(let i=0;i<16;i++)dot(Math.sin(i*43+elapsed*10)*24,10+(elapsed*60+i*7)%19,1.9,white)
  g.restore()
}
function sheet(){
  const offset=phase==='run'?Math.max(0,active.y*scale-467):0
  const Y=y=>270+scale*y-offset
  g.save();g.beginPath();g.rect(403,0,474,800);g.clip()
  if(offset){
    g.drawImage(background,403,0,474,800,403,-offset,474,800)
    g.drawImage(background,403,704,474,96,403,800-offset,474,offset+1)
  }
  drawTrail(Y)
  const {count,ranked}=standings(rocks)
  for(const s of rocks){
    const x=640+s.x*scale,y=Y(s.y)
    if(ranked.slice(0,count).includes(s)){
      dot(x,y,21,white);dot(x,y,19,colors[s.team])
    }
    stone(x,y,s.team,s.angle)
  }
  if(brush)for(const side of [-1,1])broom(640+active.x*scale,Y(active.y),side)
  if(flash?.life>0){
    g.globalAlpha=flash.life/.29
    dot(640+flash.x*scale,Y(flash.y),45-flash.life*112,'#ffffffad');g.globalAlpha=1
  }
  g.restore()
}
function modal(){
  const result=!overlay,final=phase==='final',win=points[0]>points[1],n=ends.at(-1)
  box(0,0,1280,800,0,'#03132688')
  panel(369,150,542,500)
  peaks(640,206,1,mint)
  label(result?(final?(win?'Victory':'CPU wins'):'End '+ends.length+' complete'):({help:'How to play',reset:'Restart match?',pause:'Paused'})[overlay],640,264,36,white,'center',900)
  if(result){
    label('YOU                 CPU',640,328,19,dim,'center')
    label(points[0]+'   –   '+points[1],640,390,66,white,'center',900)
    label(n?names[n>0?0:1]+' scored '+Math.abs(n):'Blank end • hammer retained',640,463,20,mint,'center')
    label(ends.map((v,i)=>'E'+(i+1)+'  '+(v?names[v>0?0:1]+' +'+Math.abs(v):'—')).slice(-4).join('     '),640,509,15,white,'center')
    button(final?'Play again':'Next end   →',468,554,344,60,proceed,true,20)
  }else if(overlay==='reset'){
    label('Current scores will be lost.',640,386,21,white,'center')
    button('Restart',455,543,176,60,newMatch,true);button('Cancel',650,543,176,60,closePanel)
  }else{
    const rows=['3 ends  •  4 stones per side  •  extra ends on ties','Click a stop point. Use ← → to steer and ↑ ↓ for weight.','C changes curl. The dotted line assumes clear ice.','Space throws. Hold again to sweep farther and straighter.','Clear the hog line. Side or back exits remove stones.','Only the closest side scores, one for each stone in the','house nearer than the rival’s best. The other side gets','the hammer (last throw). A blank keeps the hammer.']
    rows.forEach((s,i)=>label(s,640,321+i*27,16,i?white:mint,'center',i?400:700))
    button('Resume',466,554,348,60,closePanel,true,19)
  }
}
function render(){
  buttons=[];g.drawImage(background,0,0);sheet();scoreboard();consolePanel()
  if(overlay||phase==='end'||phase==='final'){buttons=[];modal()}
  canvas.style.cursor=buttons.some(inside)?'pointer':phase==='aim'&&mx>403&&mx<877?'crosshair':'default'
}
