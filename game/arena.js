const canvas=document.querySelector('canvas'),g=canvas.getContext('2d')
const white='#f1fbff',mint='#6df7d5',dim='#a0bcd1',navy='#081c32',red='#ff4959',gold='#ffc835'
const colors=[red,gold],names=['YOU','CPU'],scale=106
let seed=963
function random(){seed=seed*16807%2147483647;return seed/2147483647}
function gradient(x,y,x2,y2,...colors){
  const p=g.createLinearGradient(x,y,x2,y2)
  colors.forEach((c,i)=>p.addColorStop(i/(colors.length-1),c));return p
}
function box(x,y,w,h,r,c,edge){
  g.beginPath();g.roundRect(x,y,w,h,r);g.fillStyle=c;g.fill()
  if(edge){g.lineWidth=1;g.strokeStyle=edge;g.stroke()}
}
function dot(x,y,r,c){
  g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fillStyle=c;g.fill()
}
function line(x,y,u,v,w,c){
  g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.strokeStyle=c;g.lineWidth=w;g.stroke()
}
function poly(c,...p){
  g.beginPath();for(let i=0;i<p.length;i+=2)g.lineTo(p[i],p[i+1])
  g.closePath();g.fillStyle=c;g.fill()
}
function label(t,x,y,size,c=white,align='left',weight=700,font='Arial'){
  g.fillStyle=c;g.textAlign=align;g.textBaseline='middle';g.font=weight+' '+size+'px '+font
  g.fillText(t,x,y)
}
function peaks(x,y,s,c){
  g.save();g.translate(x,y);g.scale(s,s)
  poly(c,-35,15,-9,-17,0,-6,10,-22,39,15,28,15,10,-8,0,6,-9,-4,-24,15)
  poly(c,-16,15,-8,5,-2,12,10,0,21,15)
  g.restore()
}
function alpineNight(){
  box(0,0,1280,800,0,gradient(0,0,0,560,'#071934','#195078','#41adaf','#112748'))
  for(let i=0;i<340;i++)dot(random()*1280,random()*370,random()*1.2,'#cffcffaa')
  for(let i=0;i<1280;i+=2){
    const y=192+60*Math.sin(i*.009)+27*Math.cos(i*.016)
    box(i,0,2,y,0,gradient(i,0,i,y,'#36fff100','#37fcc018','#6effbe52'))
  }
  dot(1160,92,36,'#e0fcff');dot(1148,84,33,'#144264')
  for(let i=-1;i<10;i++){
    const x=i*160,y=235+random()*130
    poly('#6293af',x-204,500,x,y,x+190,500)
    poly('#244d73',x,y,x+190,500,x-33,500,x+21,y+104,x-11,y+79)
    poly('#c4e6ef',x-86,y+(500-y)*86/204,x,y,x+48,y+(500-y)*48/190,x+8,y+26,x+17,y+56,x-17,y+32,x-56,y+90,x-42,y+55)
  }
  for(let i=0;i<330;i++){
    const x=random()*1280,y=436+random()*134,h=40+random()*138
    for(let j=0;j<5;j++)poly('#0a2741',x,y-h+j*h*.16,x-h*(.08+j*.022),y-h*.64+j*h*.16,x+h*(.08+j*.022),y-h*.64+j*h*.16)
  }
  box(0,555,1280,245,0,gradient(0,555,0,800,'#0a2741','#041324'))
  for(let i=0;i<310;i++)dot(random()*1280,random()*800,random()*1.7,'#dcfaff66')
}
function pebbleIce(){
  for(let x of [386,877])box(x,0,17,800,0,gradient(x,0,x+17,0,'#031221','#53798a','#deffff','#355269','#061629'))
  box(403,0,474,800,0,gradient(403,0,877,0,'#a9cddf','#e4f6fb','#f4fcff','#dcf3fb','#accfdf'))
  for(const [r,c] of [[195,'#fafcff'],[194,'#2064b4'],[129,'#f5fdff'],[65,'#ec3f52'],[22,'#fff']])dot(640,270,r,c)
  for(let i=0;i<46000;i++)dot(403+random()*474,random()*800,random()*.94,i%2?'#0044770f':'#ffffff37')
  g.save();g.beginPath();g.rect(403,0,474,800);g.clip()
  for(let i=0;i<950;i++){
    const x=403+random()*474,y=random()*800
    line(x,y,x+(random()-.5)*100,y+random()*172,.6,i%3?'#ffffff38':'#234f7917')
  }
  g.restore()
  for(let y of [76,270])line(403,y,877,y,1.6,'#13355888')
  line(640,0,640,800,1.6,'#13355888');line(403,694,877,694,10,'#cf354c')
  for(let y=5;y<800;y+=26)for(let x of [403,877])line(x,y,x+(x===403?1:-1)*(y%130===5?19:9),y,2,'#20507780')
  peaks(640,560,1.28,'#28558244')
  label('F R O S T L I N E',640,606,23,'#28558250','center',900)
  for(const x of [455,825])label('HOG LINE',x,675,12,'#436782','center')
}
alpineNight();pebbleIce()
const background=document.createElement('canvas')
background.width=1280;background.height=800;background.getContext('2d').drawImage(canvas,0,0)
function stone(x,y,t,angle=0,size=1){
  g.save();g.translate(x,y);g.scale(size,size)
  dot(1,4,16,'#06132f4d');dot(0,2,15.7,'#182536')
  dot(0,0,15.4,gradient(-8,-13,6,13,'#ffffff','#83909d','#2d3745','#667487'))
  dot(0,-1,13.4,t?'#a15b00':'#971226')
  dot(0,-2,12.7,gradient(-3,-13,3,11,t?'#fff59a':'#ffb199',colors[t],t?'#f69500':'#ec092f'))
  g.translate(0,-2);g.rotate(angle)
  box(-10,-2,20,7,4,'#170e2266');box(-10,-4,20,7,4,t?'#945112':'#94132b')
  box(-9,-4,18,5,3,t?'#ffde44':'#ff6870');line(-7,-3,6,-3,1.3,'#ffffffca')
  g.restore()
}
