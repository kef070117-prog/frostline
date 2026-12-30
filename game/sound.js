let audio,muted=false,hiss,filter
function enableSound(){
  if(audio){audio.resume();return}
  audio=new AudioContext()
  const buffer=audio.createBuffer(1,audio.sampleRate,audio.sampleRate)
  const samples=buffer.getChannelData(0)
  for(let i=0;i<samples.length;i++)samples[i]=Math.random()*2-1
  const source=audio.createBufferSource()
  source.buffer=buffer;source.loop=true
  filter=audio.createBiquadFilter();filter.type='bandpass'
  hiss=audio.createGain();hiss.gain.value=0
  source.connect(filter).connect(hiss).connect(audio.destination);source.start()
}
function iceSound(speed,sweep){
  if(!audio)return
  const t=audio.currentTime
  filter.frequency.setTargetAtTime(sweep?4300:1100,t,.03)
  hiss.gain.setTargetAtTime(muted?0:Math.min(.11,speed*.05)+(sweep ? .2+.13*Math.sin(t*37) : 0),t,.03)
}
function ping(f=620,vol=.09,d=.12){
  if(!audio||muted)return
  const o=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime
  o.frequency.value=f;g.gain.value=vol;g.gain.exponentialRampToValueAtTime(.0001,t+d)
  o.connect(g).connect(audio.destination);o.start();o.stop(t+d)
}
function granite(strength){
  for(const f of [260,790,1470,2960])ping(f,Math.min(.14,strength*.16),f>1000 ? .09 : .26)
}
