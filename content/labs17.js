/* Labs added 2026-12-30: 9.5 (the gate) and Track 17 (think like an expert).
   Same shape as widgets.js: WIDGETS[id] = {t, short, guide, note, build(root)}.
   No external deps. The only network call is the learner-triggered one in 17.4. */
(function(){
var W = window.WIDGETS = window.WIDGETS || {};
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}
function q(r,s){return r.querySelector(s)}
function qa(r,s){return [].slice.call(r.querySelectorAll(s))}
function claudeURL(t){return "https://claude.ai/new?q="+encodeURIComponent(t)}
function store(k,v){try{if(v===undefined){var x=localStorage.getItem("cm:"+k);return x==null?null:JSON.parse(x)}localStorage.setItem("cm:"+k,JSON.stringify(v))}catch(e){return null}}

/* ================= 9.5 The gate ================= */
/* pure function so it can be tested: what should safe code do with this response? */
function gate(stop,text){
  var steps=[];
  if(stop!=="end_turn"){
    var why={refusal:"Claude declined, so what came back may not be your form.",max_tokens:"Claude ran out of room. The form is probably cut off.",schema_enforcement_failed:"Claude couldn't make the answer fit your form this time. It's rare, but real on Opus 5.6 and Sonnet 5.6."}[stop]||"Claude stopped early.";
    steps.push(["stop","The gate is shut: stop_reason is "+stop+". "+why]);
    return {ok:false,steps:steps,next:stop==="max_tokens"?"Try again with more max_tokens.":stop==="refusal"?"Don't retry blindly. Read the request and see what caused it.":"Throw it away, try once more, then send it to a person."};
  }
  steps.push(["ok","The gate is open: Claude says it finished (end_turn)."]);
  var d;try{d=JSON.parse(text)}catch(e){steps.push(["stop","This isn't valid JSON, so the program would crash here."]);return {ok:false,steps:steps,next:"With structured outputs on, a finished answer shouldn't look like this. Log it and look."}}
  if(!d||typeof d!=="object"||Array.isArray(d)){steps.push(["stop","It's JSON, but not a form with named boxes."]);return {ok:false,steps:steps,next:"Log it and look."}}
  steps.push(["ok","It's valid JSON."]);
  var bad=[];
  if(typeof d.vendor!=="string")bad.push("vendor should be text");
  if(!(d.amount===null||(typeof d.amount==="number"&&isFinite(d.amount))))bad.push("amount should be a number or null");
  if(["ok","unreadable"].indexOf(d.status)<0)bad.push('status should be "ok" or "unreadable"');
  Object.keys(d).forEach(function(k){if(["vendor","amount","status"].indexOf(k)<0)bad.push("surprise box: "+k)});
  if(bad.length){steps.push(["stop","Wrong shape: "+bad.join("; ")+"."]);return {ok:false,steps:steps,next:"Structured outputs exist to stop exactly this."}}
  steps.push(["ok","Every box is there and holds the right kind of thing."]);
  if(d.status==="unreadable"||d.amount===null){steps.push(["ok","Claude honestly said it couldn't read something. That's a good answer."]);return {ok:true,steps:steps,next:"Send this one to a person."}}
  if(d.amount!==412.5)steps.push(["warn","But look at the bill: it says 412.50, and this says "+d.amount+". Perfect shape, wrong fact. No schema can catch this."]);
  else steps.push(["ok","And it matches the real bill (412.50). You only know that because you checked."]);
  return {ok:d.amount===412.5,steps:steps,next:d.amount===412.5?"Save it.":"This is why you check samples against the original."};
}
W["9.5"]={
 t:"The gate: would your program survive this answer?",
 short:"Pick what came back from Claude, or break the JSON yourself, and see what safe code does.",
 guide:"The real bill says <b>Ember Tea, 412.50</b>. Pick a response below, or edit the JSON by hand. Try to make an answer that has a <b>perfect shape and a wrong fact</b>. That's the sneaky one.",
 note:"This runs in your browser and doesn't call Claude. The stop reasons are the real ones from Anthropic's docs (checked 30 Dec 2026).",
 build:function(root){
  var S=[["Good answer","end_turn",'{"vendor":"Ember Tea","amount":412.5,"status":"ok"}'],
   ["Wrong fact","end_turn",'{"vendor":"Ember Tea","amount":4125,"status":"ok"}'],
   ["Honest «can't read»","end_turn",'{"vendor":"Ember Tea","amount":null,"status":"unreadable"}'],
   ["Ran out of room","max_tokens",'{"vendor":"Ember Te'],
   ["Didn't fit the form","schema_enforcement_failed",''],
   ["Old-style chatty answer","end_turn",'Here is your data: {"amount":"₹412.50"}']];
  root.innerHTML='<div class="wrow">'+S.map(function(s,i){return '<button class="wbtn" data-i="'+i+'">'+s[0]+'</button>'}).join("")+'</div>'+
   '<div class="wrow"><label>stop_reason <select id="gStop">'+["end_turn","max_tokens","refusal","schema_enforcement_failed"].map(function(x){return '<option>'+x+'</option>'}).join("")+'</select></label></div>'+
   '<label class="l17" for="gTxt">What Claude sent back (edit me)</label><textarea id="gTxt" class="t17" rows="3" spellcheck="false"></textarea><div id="gOut" class="o17" aria-live="polite"></div>';
  var st=q(root,"#gStop"),tx=q(root,"#gTxt"),out=q(root,"#gOut");
  function draw(){var r=gate(st.value,tx.value);out.innerHTML=r.steps.map(function(s){return '<div class="s17 '+s[0]+'"><b>'+({ok:"✓",stop:"✕",warn:"!"})[s[0]]+'</b><span>'+esc(s[1])+'</span></div>'}).join("")+'<p class="n17"><b>What to do:</b> '+esc(r.next)+'</p>'}
  function pick(i){st.value=S[i][1];tx.value=S[i][2];qa(root,"[data-i]").forEach(function(b){b.classList.toggle("on",+b.dataset.i===i)});draw()}
  qa(root,"[data-i]").forEach(function(b){b.addEventListener("click",function(){pick(+b.dataset.i)})});
  [st,tx].forEach(function(x){x.addEventListener("input",function(){qa(root,"[data-i]").forEach(function(b){b.classList.remove("on")});draw()})});
  pick(0);
 }};

/* ---- shared: sort-the-cards lab ---- */
function sorter(root,cards,bins,done){
  var i=0,score=0;
  function draw(){
    if(i>=cards.length){root.innerHTML='<div class="o17"><p class="big17">'+score+' of '+cards.length+'</p><p>'+done(score,cards.length)+'</p><button class="wbtn" id="again">Play again</button></div>';q(root,"#again").addEventListener("click",function(){i=0;score=0;draw()});return}
    var c=cards[i];
    root.innerHTML='<p class="k17">Card '+(i+1)+' of '+cards.length+' · score '+score+'</p><div class="c17">'+c.t+'</div><div class="wrow">'+bins.map(function(b,k){return '<button class="wbtn" data-k="'+k+'">'+b+'</button>'}).join("")+'</div><div id="fb" aria-live="polite"></div>';
    qa(root,"[data-k]").forEach(function(b){b.addEventListener("click",function(){
      var k=+b.dataset.k,ok=k===c.a;if(ok)score++;
      qa(root,"[data-k]").forEach(function(x){x.disabled=true;if(+x.dataset.k===c.a)x.classList.add("on")});
      q(root,"#fb").innerHTML='<div class="s17 '+(ok?"ok":"warn")+'"><b>'+(ok?"✓":"!")+'</b><span>'+(ok?"Yes. ":"I'd choose <b>"+bins[c.a]+"</b>. ")+c.w+'</span></div><button class="wbtn" id="nx">'+(i===cards.length-1?"See my score":"Next card")+'</button>';
      q(root,"#nx").addEventListener("click",function(){i++;draw()});q(root,"#nx").focus();
    })});
  }
  draw();
}

/* ================= 17.1 ================= */
W["17.1"]={
 t:"Ask, assume, or just do it?",
 short:"Eight small mysteries from real jobs. Decide which ones are worth a question.",
 guide:"You're doing a job for someone and something isn't clear. Do you <b>just do it</b>, <b>assume and say so</b>, or <b>ask first</b>? Think about one thing only: what would it cost to be wrong?",
 note:"Some of these can be argued. If you disagree with me and can say why, you're learning exactly the right thing.",
 build:function(root){sorter(root,[
  {t:"You're making a poster. They didn't say what size.",a:1,w:"Pick A4 and mention it. It's a one-minute change if you're wrong."},
  {t:"«Delete the old customer list.» There are two lists that look old.",a:2,w:"Deleting the wrong one may be forever. Thirty seconds of asking is cheap."},
  {t:"Their document says «colour». Your new paragraph has the word «color».",a:0,w:"Match what's already there. Nobody needs to be asked about that."},
  {t:"«Send the invoice to Ravi.» There are two Ravis in the contacts.",a:2,w:"A bill sent to the wrong person can't be unsent."},
  {t:"You're summarising a report and don't know if they want one page or two.",a:1,w:"Do one page, and say you can make it longer. Easy to fix."},
  {t:"The spreadsheet has an empty row at the bottom.",a:0,w:"Leave it out of the total and carry on. There's only one sensible answer."},
  {t:"«Book me a flight on the 5th.» It's the 28th today.",a:2,w:"Probably next month. But a wrong ticket costs real money, so check."},
  {t:"You're writing a birthday message and don't know if their friend likes jokes.",a:1,w:"Make it warm with one gentle joke, and offer a serious version."}],
  ["Just do it","Assume and say so","Ask first"],
  function(s,n){return s>=7?"You're weighing the cost of being wrong, and that's the whole skill.":s>=5?"Good. Look again at the ones you missed: was it easy to undo, or not?":"Everyone starts here. Play it once more, and before each card ask: «if I'm wrong, can I undo it?»"})}};

/* ================= 17.2 ================= */
W["17.2"]={
 t:"Hope or proof?",
 short:"Somebody says it's done. Is that a hope, a clue, or real proof?",
 guide:"Eight people tell you «it's done». Put each one in the right pile. A <b>hope</b> has no evidence. A <b>clue</b> has some, but could still be wrong. <b>Proof</b> means they looked at the real result and compared it with a known answer.",
 note:"Three of these are things I really said while building this course.",
 build:function(root){sorter(root,[
  {t:"«It should work now.»",a:0,w:"«Should» is the word people use when they haven't looked."},
  {t:"«I ran the test and it passed.»",a:1,w:"Good, but what can that test not see? Mine passed once while two boxes overlapped on the real page."},
  {t:"«I added up three rows by hand, and the formula gives the same three totals.»",a:2,w:"A known answer, compared with the real result."},
  {t:"«The date updates by itself, I looked at the code.»",a:1,w:"I said this one. I'd looked at one part and guessed the rest, and I was wrong."},
  {t:"«My search found nine old names!»",a:1,w:"Also me. They weren't old. «Sonnet 5» also matches «Sonnet 5.5». A count isn't a finding until you read what it counted."},
  {t:"«Claude said it was sure.»",a:0,w:"Sounding sure and being right are two different things."},
  {t:"«I opened the live page on my phone, pressed the button, and the order arrived with the right total.»",a:2,w:"The real place, a real action, and a result checked against what was expected."},
  {t:"«Everybody online says it's true.»",a:0,w:"They may all be copying one person. Find where it started."}],
  ["A hope","A clue","Proof"],
  function(s,n){return s>=7?"Sharp eyes. Now use them on yourself, which is much harder.":s>=5?"Nice. The tricky ones are the clues, because they feel like proof.":"Try again, and ask each time: «did they look at the real result, and did they know the right answer beforehand?»"})}};

/* ================= 17.3 upgrade checker ================= */
/* strip python/js comments but leave strings alone, so advice in comments never triggers a rule */
function stripComments(s){
  var o="",i=0,qch=null;
  while(i<s.length){var c=s[i];
    if(qch){o+=c;if(c==="\\"){o+=s[i+1]||"";i+=2;continue}if(c===qch||c==="\n"&&qch!=="`")qch=null;i++;continue}
    if(c==='"'||c==="'"||c==="`"){qch=c;o+=c;i++;continue}
    if(c==="#"||(c==="/"&&s[i+1]==="/")){while(i<s.length&&s[i]!=="\n")i++;continue}
    o+=c;i++}
  return o;
}
/* hide brackets that sit inside text, so "{" as a message does not look like code */
function flat(s){return s.replace(/"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'/g,function(m){return m.replace(/[{}\[\]]/g,"_")})}
var K="[\"']?\\s*[:=]\\s*";
function checkUpgrade(src){
  var s=stripComments(src),out=[];
  function has(re){return new RegExp(re,"i").test(s)}
  function add(kind,t,fix){out.push({kind:kind,t:t,fix:fix})}
  if(!s.trim())return out;
  if(has("\\b(temperature|top_p|top_k)"+K))add("loud","temperature, top_p or top_k is set","Remove it. Sonnet 5.6 answers with a 400 error. Steer with clear instructions, examples and effort.");
  if(has("budget_tokens"))add("loud","A thinking budget (budget_tokens) is set","Remove it and use output_config effort instead.");
  if(has("type"+K+"[\"'](disabled|between_tools)[\"']"))add("loud","Thinking is switched off","You can't on Sonnet 5.6. Remove the thinking setting and use effort: low.");
  if(new RegExp("tool_choice"+K+"\\{[^}]*type"+K+"[\"'](any|tool)[\"']","i").test(s))add("loud","A tool is being forced (tool_choice any or tool)","Not allowed on Sonnet 5.6. Use auto, and tell Claude in the prompt when to use the tool.");
  if(/messages["']?\s*[:=]\s*\[[\s\S]*?role["']?\s*[:=]\s*["']assistant["'][^{}]*\}\s*,?\s*\]/i.test(flat(s)))add("loud","The last message is from the assistant (a prefill)","Remove it. End with a user message, and ask for the opening words in the system prompt.");
  if(has("\\boutput_format"+K)&&!/\.parse\s*\(/.test(s))add("loud","The old output_format setting is used","Move it to output_config.format.");
  if(has("[\"']nullable[\"']\\s*:"))add("loud","The schema uses nullable","Use anyOf with the real type and {\"type\": \"null\"}.");
  if(has("json_schema|strict"+K+"true")&&!has("end_turn|schema_enforcement_failed"))add("quiet","JSON is requested, but nothing checks that Claude finished","Read it only when stop_reason is end_turn (Lesson 9.5).");
  if(/content\s*\[\s*0\s*\]\s*\.\s*text/.test(s))add("quiet","Reads content[0].text","The first block can be thinking, not text. Join the blocks whose type is text.");
  var m=/max_tokens["']?\s*[:=]\s*(\d+)/i.exec(s);
  if(m&&+m[1]<1000)add("quiet","max_tokens is only "+m[1],"Thinking uses the same allowance, so the answer may never start. Try 2,000 or more.");
  if(has("messages\\.(create|stream|parse)")&&!has("effort"))add("quiet","No effort is set","The default dropped from high (Sonnet 5.5) to medium (Sonnet 5.6). Choose it yourself.");
  if(has("fine-grained-tool-streaming"))add("quiet","An old beta header is used (fine-grained-tool-streaming)","Use eager_input_streaming on the tool instead.");
  return out;
}
var OLD='response = client.messages.create(\n    model="claude-sonnet-5-5",\n    max_tokens=400,\n    temperature=0.2,\n    thinking={"type": "between_tools"},\n    output_config={"format": {"type": "json_schema", "schema": SCHEMA}},\n    messages=[{"role": "user", "content": ticket}],\n)\ndata = json.loads(response.content[0].text)';
var NEW='response = client.messages.create(\n    model="claude-sonnet-5-6",\n    max_tokens=4000,\n    output_config={\n        "effort": "low",\n        "format": {"type": "json_schema", "schema": SCHEMA},\n    },\n    messages=[{"role": "user", "content": ticket}],\n)\nif response.stop_reason == "end_turn":\n    texts = [b.text for b in response.content if b.type == "text"]\n    data = json.loads(texts[-1])\nelse:\n    print("Try again or ask a person:", response.stop_reason)';
W["17.3"]={
 t:"Upgrade checker: will this code break on Sonnet 5.6?",
 short:"Paste a Claude API call and find the loud and quiet problems before your users do.",
 guide:"This code worked fine on Sonnet 5.5. <b>Before you read the list</b>, look at the code and guess how many problems there are. Then fix them one at a time and watch the list shrink. You can paste your own code too: it stays in your browser.",
 note:"A simple checker that looks for known patterns from Anthropic's Sonnet 5.6 migration guide (checked 30 Dec 2026). A clean result means «nothing obvious», not «safe». You still need the guide, and your own test examples.",
 build:function(root){
  root.innerHTML='<div class="wrow"><button class="wbtn" id="uOld">Old code</button><button class="wbtn" id="uNew">Show me the fixed version</button><button class="wbtn" id="uClr">Clear</button></div><label class="l17" for="uTxt">Your code</label><textarea id="uTxt" class="t17" rows="12" spellcheck="false"></textarea><div id="uOut" class="o17" aria-live="polite"></div>';
  var tx=q(root,"#uTxt"),out=q(root,"#uOut");
  function draw(){var r=checkUpgrade(tx.value),L=r.filter(function(x){return x.kind==="loud"}),Q=r.filter(function(x){return x.kind==="quiet"});
   if(!tx.value.trim()){out.innerHTML='<p>Paste some code to begin.</p>';return}
   out.innerHTML='<p><b>'+L.length+' loud</b> (it will crash) · <b>'+Q.length+' quiet</b> (it will behave differently)</p>'+(r.length?L.concat(Q).map(function(x){return '<div class="s17 '+(x.kind==="loud"?"stop":"warn")+'"><b>'+(x.kind==="loud"?"✕":"!")+'</b><span><b>'+esc(x.t)+'.</b> '+esc(x.fix)+'</span></div>'}).join(""):'<div class="s17 ok"><b>✓</b><span>Nothing obvious. Now run your five hardest examples on both models.</span></div>')}
  tx.addEventListener("input",draw);
  [["#uOld",OLD],["#uNew",NEW],["#uClr",""]].forEach(function(p){q(root,p[0]).addEventListener("click",function(){tx.value=p[1];draw()})});
  tx.value=OLD;draw();
 }};

/* ================= 17.4 live lab ================= */
/* list prices per million tokens, platform.claude.com/docs/en/about-claude/pricing, checked 2026-12-30 */
var MODELS={"claude-haiku-5-5":["Haiku 5.5",0.10,0.50],"claude-sonnet-5-6":["Sonnet 5.6",2,10],"claude-opus-5-6":["Opus 5.6",4,20],"claude-fable-5-2":["Fable 5.2",8,40]};
function cost(model,i,o){var m=MODELS[model],a=m[1],b=m[2];if(model==="claude-haiku-5-5"&&i>100000){a=0.5;b=2.5}return (i*a+o*b)/1e6}
function money(x){return x<0.01?"$"+x.toFixed(5):"$"+x.toFixed(4)}
function request(model,effort,sys,prompt,max){var b={model:model,max_tokens:max,output_config:{effort:effort},messages:[{role:"user",content:prompt}]};if(sys)b.system=sys;return b}
function explain(status,msg){
  if(status===401&&/CORS/i.test(msg))return "Your organisation doesn't allow calls from a browser. That's a safety setting, not a mistake of yours. Use «Open in Claude» instead.";
  if(status===401)return "The key wasn't accepted. Check that you copied all of it.";
  if(status===429)return "Too many requests, or you've reached a limit. Wait a minute and try again.";
  if(status===529)return "Claude is very busy right now. Try again shortly.";
  if(status===400&&/credit/i.test(msg))return "This account has no credit yet. Add a little at platform.claude.com.";
  return msg||"Something went wrong (status "+status+").";
}
W["17.4"]={
 t:"Live lab: talk to the real Claude API",
 short:"One question, two settings, side by side: the real answers, tokens and cost.",
 guide:"Write a question. Choose settings for A and B, changing just <b>one</b> thing between them. <b>Guess what will happen</b>, then run both.",
 note:"This makes two real, paid API calls each time you press Run. Your key stays in memory, goes only to api.anthropic.com, and is gone when you leave this lesson. Prices are list prices checked 30 Dec 2026; your Console shows the true bill.",
 build:function(root){
  function col(n,m,e){return '<div class="col17"><b>'+n+'</b><label>Model <select id="m'+n+'">'+Object.keys(MODELS).map(function(k){return '<option value="'+k+'"'+(k===m?" selected":"")+'>'+MODELS[k][0]+'</option>'}).join("")+'</select></label><label>Effort <select id="e'+n+'">'+["low","medium","high","xhigh","max"].map(function(k){return '<option'+(k===e?" selected":"")+'>'+k+'</option>'}).join("")+'</select></label><div class="o17" id="r'+n+'" aria-live="polite"><p class="k17">The answer will appear here.</p></div></div>'}
  root.innerHTML='<label class="l17" for="pU">Your question</label><textarea id="pU" class="t17 plain17" rows="3">A bat and a ball cost ₹110. The bat costs ₹100 more than the ball. What does the ball cost? Answer in one short sentence.</textarea>'+
   '<label class="l17" for="pS">System line (optional: who should Claude be?)</label><input id="pS" class="i17" placeholder="You are talking to a six-year-old.">'+
   '<div class="wrow"><label>Max tokens <input id="pM" type="number" min="1" max="8000" value="2000" style="width:90px"></label><span class="k17" id="pC"></span></div>'+
   '<div class="grid17">'+col("A","claude-haiku-5-5","low")+col("B","claude-haiku-5-5","high")+'</div>'+
   '<label class="l17" for="pK">Practice API key (needed only for Run)</label><input id="pK" class="i17" type="password" autocomplete="off" spellcheck="false" placeholder="sk-ant-…">'+
   '<div class="wrow"><button class="wbtn on" id="pR">▶ Run A and B</button><a class="wbtn" id="pO" target="_blank" rel="noopener noreferrer">Open in Claude (free, no key)</a></div><div id="pE" aria-live="polite"></div>';
  var g=function(s){return q(root,s)},max=function(){return Math.max(1,Math.min(8000,Math.round(+g("#pM").value)||2000))};
  function sync(){
    var top=["A","B"].reduce(function(t,n){return t+max()*MODELS[g("#m"+n).value][2]/1e6},0);
    var diff=[g("#mA").value!==g("#mB").value?"model":"",g("#eA").value!==g("#eB").value?"effort":""].filter(Boolean);
    g("#pC").textContent="The two answers together can cost at most "+money(top)+", plus your question. "+(diff.length===1?"You're changing one thing: "+diff[0]+". Fair test.":diff.length?"You're changing two things, so you won't know which one mattered.":"A and B are the same. That's a fair way to see how much answers vary.");
    var t=(g("#pS").value.trim()?g("#pS").value.trim()+"\n\n":"")+g("#pU").value;g("#pO").href=claudeURL(t);
  }
  root.addEventListener("input",sync);root.addEventListener("change",sync);sync();
  function one(n,key){
    var box=g("#r"+n),m=g("#m"+n).value,t0=Date.now();box.innerHTML='<p class="k17">Claude is working…</p>';
    return fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"content-type":"application/json","x-api-key":key,"anthropic-version":"2026-10-21","anthropic-dangerous-direct-browser-access":"true"},body:JSON.stringify(request(m,g("#e"+n).value,g("#pS").value.trim(),g("#pU").value,max()))})
     .then(function(r){return r.json().catch(function(){return {}}).then(function(j){return {s:r.status,ok:r.ok,j:j}})})
     .then(function(r){
       if(!r.ok){box.innerHTML='<div class="s17 stop"><b>✕</b><span>'+esc(explain(r.s,(r.j.error&&r.j.error.message)||""))+'</span></div>';return}
       var u=r.j.usage||{},txt=(r.j.content||[]).filter(function(b){return b.type==="text"}).map(function(b){return b.text}).join("");
       box.innerHTML='<div class="a17">'+(txt?esc(txt):"<em>(No answer text. Look at stop_reason.)</em>")+'</div><p class="k17">stop_reason: <b>'+esc(r.j.stop_reason)+'</b><br>tokens in '+(u.input_tokens||0)+' · out '+(u.output_tokens||0)+'<br>cost <b>'+money(cost(m,u.input_tokens||0,u.output_tokens||0))+'</b> · '+((Date.now()-t0)/1000).toFixed(1)+' seconds</p>';
     }).catch(function(){box.innerHTML='<div class="s17 stop"><b>✕</b><span>Couldn\'t reach Claude. Are you online? Some school and office networks block this.</span></div>'});
  }
  g("#pR").addEventListener("click",function(){
    var key=g("#pK").value.trim(),E=g("#pE");E.innerHTML="";
    if(!key){E.innerHTML='<div class="s17 warn"><b>!</b><span>Run needs a practice key. No key? Use «Open in Claude», it\'s free.</span></div>';return}
    if(!g("#pU").value.trim()){E.innerHTML='<div class="s17 warn"><b>!</b><span>Write a question first.</span></div>';return}
    var b=g("#pR");b.disabled=true;b.textContent="Running…";
    Promise.all([one("A",key),one("B",key)]).then(function(){b.disabled=false;b.textContent="▶ Run A and B"});
  });
 }};

/* ================= 17.5 thirty drills ================= */
var D=[
["Ask well","Say what done looks like","Take a question you'd normally ask in five words. Add one line: what a finished answer looks like.","Help me improve this question before you answer it. My question: [YOURS]. A finished answer looks like: [YOURS]. What's still missing that you'd have to guess?"],
["Ask well","Give an example","Show Claude one example of what you like, and ask for three more in that style.","Here's an example of the style I like:\n[PASTE]\nTell me in three short points what makes it work, then write three new ones about [TOPIC]."],
["Ask well","Shrink it","Take something long that you wrote. Cut it in half yourself first, then compare with Claude's version.","Here is my text and my own half-length version. Which cuts were good, and which one lost something important?\nORIGINAL: [PASTE]\nMINE: [PASTE]"],
["Ask well","Make it ask you","Let Claude interview you, one question at a time.","I want to [GOAL]. Interview me with one question at a time until you know enough. Stop as soon as another question wouldn't change your answer, then give me the plan."],
["Ask well","Same thing, three readers","Explain one idea to a child, a boss and an expert.","Explain [IDEA] in three short versions: for a 10-year-old, for a busy boss, and for an expert. Then tell me what you left out of each one, and why."],
["Ask well","Fix a bad answer","Find an answer you didn't like. Improve it with one sentence of feedback.","Your answer missed what I needed. The part that's wrong: [ONE SENTENCE]. Before you fix it, tell me what you think I actually want."],
["Ask well","Your prompt card","Turn your best prompt this week into a template with blanks.","Turn this prompt into a reusable template with [BLANKS]. Remove anything that isn't doing useful work, and tell me what you removed:\n[PASTE]"],
["Check well","Catch a mistake","Ask about something you know better than anyone. Find the error.","Tell me 8 specific facts about [SOMETHING I KNOW VERY WELL], and how sure you are of each out of 10. Don't search the web."],
["Check well","Get Claude to argue against you","Write your opinion in two lines first. Then hear the best case against it.","I believe: [YOUR VIEW]. Give me the strongest honest case against it, the way someone smart who disagrees would say it. Then tell me what would settle the question."],
["Check well","Where does it say that?","Give Claude a document and ask for exact quotes.","Using only this document, answer: [QUESTION]. For every claim, copy the exact sentence it came from. If the document doesn't say, write \"it doesn't say\".\n[PASTE]"],
["Check well","Three by hand","Get a formula from Claude. Work out three rows yourself before you look.","Write a spreadsheet formula that [WHAT IT SHOULD DO]. Then list three tricky rows that could break it. Don't tell me the answers, I'll work them out by hand first."],
["Check well","The missing half","Ask what an answer left out.","Look at this answer: [PASTE]. What important thing does it not mention? Who would be unhappy with it, and why?"],
["Check well","Before it goes wrong","Pick a plan you have. Imagine it failed.","My plan: [PLAN]. Imagine it's three months from now and it failed. Write the three most likely reasons, and one cheap thing I could do this week about each."],
["Check well","How sure am I?","Write five guesses about your week, with how sure you are. Check them on Sunday.","Help me write five predictions about my week that will be clearly right or wrong by Sunday. Ask me how sure I am of each, from 50% to 100%."],
["Build","Spot the boring job","List what you did yesterday. Find the job you repeat.","Here's what I did yesterday: [LIST]. Which one job repeats, follows rules, and wouldn't be a disaster if it went slightly wrong? Explain your choice."],
["Build","Write the recipe","Write that job as steps a stranger could follow.","I'll describe a job I repeat. Turn it into numbered steps a new person could follow. Mark any step where you had to guess what I do.\n[DESCRIBE IT]"],
["Build","Hand it over","Let Claude do the boring job on real input. Time both ways.","Follow this recipe on the input below. Stop and ask if a step isn't clear.\nRECIPE: [PASTE]\nINPUT: [PASTE]"],
["Build","Add a check","Make the job check its own work before it shows you.","Here's my recipe: [PASTE]. Add a final step that checks the result against 4 yes/no questions, and shows me any \"no\" before the result."],
["Build","Make a tiny tool","Describe a small helper page and build it.","Build me a small one-page tool as an Artifact: it should [ONE JOB]. Keep it very simple. Then tell me one way it could give a wrong answer."],
["Build","Try to break it","Feed your tool strange input: empty, huge, wrong language.","Here's what my tool does: [DESCRIBE]. Give me 8 nasty inputs to try, from most likely to happen to least likely, and what should happen for each."],
["Build","Turn it into a Skill","Save your recipe so Claude can use it any time.","Turn this recipe into a Claude Skill: a SKILL.md with a clear name, a description of when to use it, and the steps. Then explain why you worded the description that way.\n[PASTE]"],
["Help others","Listen first","Ask one person what wastes their time. Don't mention AI.","I asked someone what wastes their time. They said: [THEIR WORDS]. What might the real problem be underneath? Give me two follow-up questions I could ask."],
["Help others","Solve one small thing","Fix one small problem for that person.","Someone I know has this problem: [PROBLEM]. Suggest the smallest useful thing I could make for them in one hour. Smaller than your first idea."],
["Help others","Explain it simply","Explain what you made in three sentences without tech words.","Here's how I explain it: [YOUR 3 SENTENCES]. Point to any word my grandmother wouldn't know, and any claim she could fairly doubt."],
["Help others","Hear the hard truth","Ask that person what's annoying about it. Say thank you.","I got this feedback: [PASTE]. Which part should I act on first, and which part is just taste? Don't soften it."],
["Help others","What's it worth?","Work out the time it saves, in hours and money.","What I made saves about [TIME] each [DAY/WEEK] for someone whose hour is worth about [AMOUNT]. Work out the yearly value step by step. Then tell me which of my numbers is the shakiest."],
["Help others","Write the offer","Three lines: the problem, the result, the price.","Here's my offer in three lines: [PASTE]. Read it as a busy, slightly doubtful customer. What question stops you saying yes?"],
["Help others","Say what it can't do","Write an honest list of what your thing can't do.","Here's what I made: [DESCRIBE]. Help me write three honest limits in plain words, so nobody gets a nasty surprise."],
["Help others","Teach someone","Teach one idea from this course to a beginner. Watch their face.","I'm going to teach [IDEA] to someone who has never used Claude, in ten minutes. Give me one everyday comparison, one thing for them to try, and the moment they'll most likely get lost."],
["Help others","Look back","Read your 29 lines. Choose the next skill.","Here are my notes from 30 days of practice: [PASTE]. What pattern do you see? What am I clearly better at, what am I avoiding, and what one skill should I work on next?"]];
W["17.5"]={
 t:"Your 30 drills",
 short:"One 15-minute drill a day, with the prompt ready. Your ticks are saved on this device.",
 guide:"Do the next drill on the list. Press <b>Open in Claude</b> to start with the prompt filled in, swap the [BRACKETS] for your own words, and tick it off when you've written your «Today I learned» line.",
 note:"Your progress is saved only in this browser.",
 build:function(root){
  var done=store("drills")||{},cur=0;while(cur<D.length-1&&done[cur])cur++;
  function draw(){
   var n=D.filter(function(_,i){return done[i]}).length,d=D[cur];
   root.innerHTML='<p class="k17">'+n+' of 30 done</p><div class="dots17">'+D.map(function(x,i){return '<button data-d="'+i+'" class="'+(done[i]?"dn ":"")+(i===cur?"cu":"")+'" aria-label="Drill '+(i+1)+': '+esc(x[1])+(done[i]?", done":"")+'">'+(i+1)+'</button>'}).join("")+'</div>'+
    '<div class="c17"><span class="k17">Drill '+(cur+1)+' · '+d[0]+'</span><h3>'+esc(d[1])+'</h3><p>'+esc(d[2])+'</p><pre class="p17">'+esc(d[3])+'</pre></div>'+
    '<div class="wrow"><a class="wbtn on" target="_blank" rel="noopener noreferrer" href="'+esc(claudeURL(d[3]))+'">Open in Claude ↗</a><button class="wbtn" id="dT">'+(done[cur]?"Untick":"✓ Done, I wrote my line")+'</button></div>'+(n===30?'<div class="s17 ok"><b>★</b><span>Thirty drills. Most people never do this. Go back and read your very first line.</span></div>':"");
   qa(root,"[data-d]").forEach(function(b){b.addEventListener("click",function(){cur=+b.dataset.d;draw()})});
   q(root,"#dT").addEventListener("click",function(){if(done[cur])delete done[cur];else{done[cur]=1;var k=cur;while(k<D.length-1&&done[k])k++;cur=k}store("drills",done);draw()});
  }
  draw();
 }};
window.LABS17={gate:gate,checkUpgrade:checkUpgrade,cost:cost,request:request,explain:explain,OLD:OLD,NEW:NEW,drills:D};
})();
