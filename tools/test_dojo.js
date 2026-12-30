// Logic tests for the Dojo and Live Lab. usage: node tools/test_dojo.js
const fs=require('fs'),vm=require('vm'),path=require('path'),assert=require('assert');
const ctx={window:{},console,localStorage:{getItem(){return null},setItem(){}}};ctx.window=ctx;vm.createContext(ctx);
for(const f of ['dojo','livelab'])vm.runInContext(fs.readFileSync(path.join(__dirname,'..','content',f+'.js'),'utf8'),ctx);
const D=ctx.DOJO,L=ctx.LIVELAB;let n=0;const ok=(c,m)=>{assert(c,m);n++};
// decision drills: valid answers, answers spread across positions
for(const k in D.judges){const it=D.judges[k];it.forEach(i=>ok(i.a>=0&&i.a<(i.opts?i.opts.length:3)&&i.why,k));
  const c={};it.forEach(i=>c[i.a]=(c[i.a]||0)+1);ok(Object.keys(c).length===3,k+' uses every position')}
// model desk: exactly one cheapest passing row, and the explanations' claims hold
D.tasks.forEach(t=>ok(D.taskBest(t)>=0,t.t));
const costs=t=>t.row.map(r=>D.cost(r[0],t.n,t.i,r[2]));
ok(costs(D.tasks[0])[1]/costs(D.tasks[0])[0]>10,'over ten times');ok(costs(D.tasks[4])[2]<25,'lunch');
// linter: every sample has errors, and its fix has none (repeat until stable)
D.samples.forEach(s=>{const r=D.lint(JSON.stringify(s[1]));ok(r.items.some(x=>x.level==='error'),s[0]);
  ok(!D.lint(r.fixed).items.some(x=>x.level==='error'),s[0]+' fix is clean: '+JSON.stringify(D.lint(r.fixed).items))});
ok(D.lint('{').items[0].path==='JSON','bad json');ok(D.lint('{"x":"sk-ant-1"}').items[0].msg.includes('key'),'key warning');
ok(!D.lint('{"model":"claude-haiku-5-5","max_tokens":9,"thinking":{"type":"disabled"},"messages":[{"role":"user","content":"x"}]}').items.some(x=>x.level==='error'),'haiku may disable thinking');
// live lab: every shipped request passes our own linter
L.experiments.forEach(x=>['claude-haiku-5-5','claude-sonnet-5-6','claude-opus-5-6'].forEach(m=>x.bodies(m).forEach(b=>{const e=D.lint(JSON.stringify(b[1])).items.filter(i=>i.level==='error');ok(!e.length,x.id+JSON.stringify(e))})));
// gym puzzle: rival first exceeds in month 5
let mth=1;while(1350*mth<=2000+900*mth)mth++;ok(mth===5,'gym month '+mth);
ok(Math.abs(L.price('claude-sonnet-5-6',{input_tokens:1e6,output_tokens:1e6})-12)<1e-9,'price');ok(L.tool('add',{a:2400,b:1850})==='4250','sum');
console.log('DOJO OK: '+n+' checks');
