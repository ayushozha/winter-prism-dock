const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const dot=(x,y,r,col,stroke='none',w=3)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+col+'" stroke="'+stroke+'" stroke-width="'+w+'"/>'
const rect=(x,y,w,h,col,r=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+col+'"/>'
const path=(d,col,stroke='none',w=3)=>'<path d="'+d+'" fill="'+col+'" stroke="'+stroke+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>'
const txt=(s,x,y,n,col)=>'<text x="'+x+'" y="'+y+'" font-size="'+n+'" text-anchor="middle" font-family="Trebuchet MS,Arial,sans-serif" font-weight="900" fill="'+col+'">'+s+'</text>'
const at=(x,y,art,r=0,k=1)=>'<g transform="translate('+x+' '+y+') rotate('+r+') scale('+k+')">'+art+'</g>'
const sky=(c,d)=>'<defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="'+c+'"/><stop offset="1" stop-color="'+d+'"/></linearGradient></defs>'+rect(0,0,700,520,'url(#sky)')
const stars=(n,col,depth=510)=>repeat(n,i=>dot((i*317.37)%704,(i*i*72.3+44)%depth,.9+i%3,col))


function scene(s){
 const gold='#ffd873',mint='#71fce8',pink='#ff809e',blue='#100e2f'
 const orbit=(radius,n,color)=>dot(350,260,radius,'none','#7469af',3)+repeat(8,i=>at(350,260,dot(0,-radius, i?7:24,blue,i?'#988eca':gold,i?3:6),i*45))+at(350,260,dot(0,-radius,32,color+'33')+dot(0,-radius,17,color)+dot(-5,-radius-4,6,'#ffffff'),n*45)
 return sky('#101135','#383070')+stars(138,'#ffffff88')+repeat(3,i=>path('M'+(70+i*26)+' 0l-85 105','none','#8e88ff66',4))+orbit(202,s.a,mint)+orbit(119,s.b,pink)+dot(350,260,85,'#4b3e88')+dot(350,260,73,'#1b1847')+path('M350 196l38 60-38 64-38-64Z',s.a+s.b?'#7856da':gold)+path('M350 196v77l-38-17Z','#f2e8ff')+path('M350 196v77l38-17Z',mint)+txt('FUEL',78,428,18,gold)+repeat(s.l+3,i=>rect(50+i*18,442,12,35,i<s.f?gold:'#726998',4))+txt('OUTER',618,64,21,mint)+txt(s.a,618,113,41,mint)+txt('INNER',618,400,21,pink)+txt(s.b,618,449,41,pink)
}

export {scene}
