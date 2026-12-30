function distance(s){return Math.hypot(s.x,s.y)}
function standings(rocks){
  const ranked=rocks.filter(s=>distance(s)<=house+radius).sort((a,b)=>distance(a)-distance(b))
  const team=ranked[0]?.team
  const limit=distance(ranked.find(s=>s.team!==team)||{x:10,y:0})
  return {team,count:ranked.filter(s=>distance(s)<limit-1e-6).length,ranked}
}
function evaluateShot(rocks,shot,last){
  const copy=rocks.map(s=>({...s})),s=delivery(1,shot.line,shot.weight,shot.turn)
  copy.push(s)
  while(advance(copy,s,0)){}
  const {team,count,ranked}=standings(copy)
  let value=(team===1?1:-1)*count*(last?10:2)
  for(const r of ranked)value+=(r.team?1:-1)*(.55+1/(.4+distance(r)))
  if(!last&&copy.includes(s)&&s.y>1&&s.y<3&&Math.abs(s.x)<.7)value+=.65
  return value+Math.random()*.55
}
function planOpponent(rocks,thrown){
  const choices=[]
  for(const turn of [-1,1]){
    for(const [x,y] of [[0,0],[.38,.3],[-.38,.3],[0,1.2],[0,2.35],[-.7,-.3],[.7,-.3]])
      choices.push(target(x,y,turn))
    for(const s of rocks)if(!s.team)for(const pace of [.54,3.9])
      choices.push(target(s.x,s.y,turn,pace))
  }
  const best=choices.map(shot=>({shot,value:evaluateShot(rocks,shot,thrown===7)})).sort((a,b)=>b.value-a.value)[0].shot
  best.line+=(Math.random()-.5)*.41
  best.weight+=(Math.random()-.5)*.62
  return best
}
