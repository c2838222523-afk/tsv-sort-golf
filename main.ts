import{readdirSync as R,readFileSync as F,writeFileSync as W}from"node:fs"
let f=R("/input")[0],a=F("/input/"+f,"utf8").split("\n")
a.pop()
let d=c=>c>="0"&&c<="9",k=r=>r.split("\t")[1]
a.sort((x,y)=>{
 let p=k(x),q=k(y),i=0,j=0
 while(i<p.length&&j<q.length){
  if(d(p[i])&&d(q[j])){
   let s=i,t=j
   while(i<p.length&&d(p[i]))i++
   while(j<q.length&&d(q[j]))j++
   let m=p.slice(s,i).replace(/^0+/,""),n=q.slice(t,j).replace(/^0+/,"")
   if(m.length-n.length)return m.length-n.length
   if(m!=n)return m<n?-1:1
  }else{
   if(p[i]!=q[j])return p[i]<q[j]?-1:1
   i++;j++
  }
 }
 return p.length-i-(q.length-j)
})
W("/output/"+f.replace(/\.in$/,".out"),a.join("\n")+"\n")
