f=require('fs'),d='/input/'
i=f.readdirSync(d)[0]
o=f.readFileSync(d+i,'utf8').trim().split('\n').slice(1).map(s=>s.replace(/(.)\1*/g,n=>n.length+n[0])).join('\n')+'\n'
f.writeFileSync('/output/'+i.slice(0,-2)+'out',o)
