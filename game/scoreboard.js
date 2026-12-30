function hammerIcon(x,y){
  g.save();g.translate(x,y);g.rotate(.68);box(-2,-4,4,19,1,white)
  box(-9,-8,18,8,2,white);g.restore()
}
function scoreboard(){
  peaks(67,69,.91,mint)
  label('FROSTLINE',112,71,36,white,'left',900,'Arial Black')
  label('A L P I N E    /    C U R L I N G',42,115,15,mint)
  panel(28,162,330,260)
  const done=phase==='final'||phase==='end',end=ends.length+(done?0:1)
  label(end>3?'EXTRA END  '+(end-3):'END   0'+end+'  /  03',50,194,17,mint)
  label('HAMMER',313,194,12,dim,'right')
  hammerIcon(330,193)
  line(50,220,336,220,1,'#436078')
  const start=Math.max(0,end-3)
  for(let j=0;j<3;j++)label(start+j+1,184+j*38,244,14,dim,'center')
  label('TOT',315,244,14,dim,'center')
  for(let i=0;i<2;i++){
    const y=286+i*54
    if(!done&&team===i)box(39,y-23,307,47,10,'#7ad7fe18')
    stone(66,y,i,0,.87);label(names[i],91,y,19)
    if(!done&&hammer===i)hammerIcon(151,y)
    for(let j=0;j<3;j++){
      const n=ends[j+start]
      label(n==null?'–':Math.max(0,n*(i?-1:1)),184+j*38,y,20,n==null?'#65829a':white,'center')
    }
    label(points[i],315,y,31,colors[i],'center',900)
  }
  label('Last stone',50,391,15,dim)
  hammerIcon(262,389);label(names[hammer],335,391,16,colors[hammer],'right')
  panel(28,448,330,212)
  label('ON THE ICE',51,480,15,mint)
  const {count,team:leader,ranked}=standings(rocks)
  label(count?names[leader]+'  +'+count:'No score',335,480,17,count?colors[leader]:white,'right')
  for(let i=0;i<2;i++){
    label(names[i],51,525+i*46,16)
    const used=rocksThrown(i)
    for(let j=0;j<4;j++){
      const x=145+j*55,y=525+i*46
      if(j<used)dot(x,y,11,'#244058')
      else stone(x,y,i,0,.86)
    }
  }
  label('Stones left',51,627,15,dim)
  label(ranked.length?'Closest   '+distance(ranked[0]).toFixed(2)+' m':'House empty',335,627,15,white,'right')
  button('H   How to play',28,710,172,48,()=>overlay='help')
  button('New match',212,710,146,48,()=>overlay='reset')
}
function rocksThrown(i){
  const n=thrown+(phase==='run'||phase==='settle'?1:0)
  return Math.floor(n/2)+(n%2&&i!==hammer?1:0)
}
