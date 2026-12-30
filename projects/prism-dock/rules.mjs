const start=l=>({l,a:[4,1,1][l],b:[5,1,4][l],f:l+3})
const labels=()=>['Pulse','Flip']
const step=(s,i)=>({...s,a:(s.a+1+i)%8,b:(s.b+10-i*3)%8,f:s.f-1})
const won=s=>s.a+s.b===0
const lost=s=>!won(s)&&s.f<=0
const status=s=>won(s)?'Both moons docked.':lost(s)?'Out of fuel. Try changing the mix of pulses.':s.f+' burns left · Outer '+s.a+' / Inner '+s.b+' ticks past north.'

export {start,step,won,lost,status,labels}
