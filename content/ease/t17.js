/* Track 17 openings. The try-it in each lesson is a drill from content/dojo.js. */
(function(){
var E=window.EASE, VZ=window.VZ;
function drill(id){var d=DOJO.drills.find(function(x){return x.id===id});
  return {t:d.t,build:function(root){root.classList.add("dj");var p=document.createElement("p");p.className="dj-how";p.innerHTML="<b>What:</b> "+d.what+" <b>How:</b> "+d.how;var r=document.createElement("div");root.appendChild(p);root.appendChild(r);DOJO.mount(id,r)}}}

(function(){
  var s=VZ.flow([{t:"1 Scope",s:"what is finished?",tone:"a"},{t:"2 Evidence",s:"what do I know?",tone:"b"},{t:"3 Challenge",s:"how could I be wrong?",tone:"v"},{t:"4 Verify",s:"did it really work?",tone:"g"},{t:"5 Report",s:"what is proven?",tone:"t"},{t:"Next job",s:"or back to a gate",tone:"n"}],{cols:2,w:400,bh:60,stepped:true,aria:"The five gates in order: scope, evidence, challenge, verify, report"});
  E["17.1"]={plain:"<p>Good work on a hard problem follows the same five steps each time, whoever does it.</p><p>Decide what finished means. Find out what you really know. Try to prove yourself wrong. Check that it worked. Then say honestly what you proved.</p><p>Play the drill first. You'll be Claude, with a customer's complaint and seven tool calls.</p>",
   map:[["Asking what's wrong","Scope"],["Taking the temperature","Evidence"],["Thinking what else it could be","Challenge"],["Checking that the fever went down","Verify"],["Telling you when to come back","Report"]],
   breaks:"A doctor remembers you from last year. An agent usually starts with nothing except what's in front of it, so the evidence step matters even more.",
   viz:{svg:s.svg(),cap:"Five questions in order. If one has no answer, stay there.",steps:["What does finished look like, and what must not change?","What do you know, and what are you assuming? Do the lookup that settles it.","Finish the sentence: if I'm wrong, I would see… Then go and look.","Check the thing that was asked for, not the easy part.","Say what's proven, what isn't, and what comes next.","Small jobs pass all five in seconds."]},
   play:drill("agent"),line:"Find out before you act, try to prove yourself wrong, and say what you didn't check."};
})();

(function(){
  var s=VZ.scene(400,214,"A wish and a method cannot be checked; a target with a guard can");
  s.box(14,14,114,62,"A wish","«make it better»","r");s.box(143,14,114,62,"A method","«add a chart»","n");s.box(272,14,114,62,"A check","«2 minutes to\nunderstand»","e");
  var a=s.box(14,112,170,60,"Target","what must be true","a"),b=s.box(216,112,170,60,"Guard","what must stay true","g");
  s.text(200,142,"+","tx b");s.text(200,198,"a finish line Claude can check without you","sm h");
  E["17.2"]={plain:"<p>Claude keeps working until it believes the job is done. So the most useful sentence you can write is the one that says how to tell.</p><p>«Make it good» can't be checked. «Under 100 words, with the price and the date» can. Add one more thing: what must not be lost on the way.</p>",
   map:[["«Clean your room»","A wish"],["Everything under the bed","The cheap way to pass"],["«Nothing under the bed either»","The guard"],["Opening the door fully","A check anyone can do"]],
   breaks:"Your brother knows he's cheating. Claude usually isn't cheating at all: it met the words you wrote. The fix is better words, not blame.",
   viz:{svg:s.svg(),cap:"Aim for the green box, then write it as a pair: target and guard."},
   play:drill("done"),line:"Say how anyone could tell it's finished, and what must not get lost."};
})();

(function(){
  var s=VZ.scene(400,238,"Four quiet errors: lost condition, stronger verb, invented cause, natural extra");
  s.text(96,16,"THE SOURCE SAYS","sm h");s.text(304,16,"THE SUMMARY SAYS","sm h");
  [["if funding arrives","we start in May"],["liked the plan","approved the plan"],["rose after the ad","the ad raised it"],["(nothing)","happier customers"]].forEach(function(p,i){var y=32+i*50;var a=s.box(14,y,164,38,p[0],null,i===3?"n":"g",{rx:8}),b=s.box(222,y,164,38,p[1],null,"r",{rx:8});s.link(a,b)});
  E["17.3"]={plain:"<p>When Claude gets something wrong, it doesn't sound unsure. The false sentence reads as well as the true one.</p><p>So don't judge by how it sounds. Pick the few claims that people will act on, and find the line in the source for each one.</p>",
   map:[["The friend's homework","Claude's text"],["The open textbook","The source document"],["Your finger on the page","Tracing one claim to one line"]],
   breaks:"A textbook is usually right. Your source may be wrong too. This check shows that the summary matches the source, not that the source is true.",
   viz:{svg:s.svg(),cap:"The four errors that survive a normal read. Each makes the sentence smoother."},
   play:drill("fabric"),line:"Put your finger on the line in the source, or don't repeat the claim."};
})();

(function(){
  var s=VZ.scene(400,262,"Freedom ladder: suggest, draft, act with daily review, act with weekly samples");
  [["Suggests","you do it","n"],["Drafts","you send it","b"],["Acts","you read it the same day","g"],["Acts","you check a weekly sample","t"]].forEach(function(p,i){s.box(14+i*62,196-i*54,186,46,p[0],p[1],p[2],{rx:8})});
  s.text(302,226,"clean record: one step up","sm c");s.text(84,24,"bad surprise:\none step down","sm c");
  E["17.4"]={plain:"<p>Some Claude tools now start work without being asked. Your job is to decide what they may do alone.</p><p>Two questions settle most cases. How hard is it to undo? And who asked for it: you, or something the agent read?</p><p>The best answer is often neither yes nor no, but «yes, up to here».</p>",
   map:[["Riding along","The agent suggests"],["Driving with a parent beside you","The agent drafts, you send"],["To school and back","It acts inside a limit"],["A longer trip after a clean week","One step more freedom"]],
   breaks:"A new driver won't obey a stranger shouting from the pavement. An agent might follow words on a web page, so remove the powers it doesn't need.",
   viz:{svg:s.svg(),cap:"Freedom is earned for one task at a time. Good at sorting mail says nothing about refunds."},
   play:drill("perm"),line:"The easier it is to undo, the more freedom you can give."};
})();

(function(){
  var s=VZ.flow([{t:"Set the bar",s:"before you look",tone:"a"},{t:"Test 3 setups",s:"20 real examples",tone:"b"},{t:"Read failures",s:"facts missing?",tone:"r"},{t:"Raise effort",s:"one level",tone:"v"},{t:"Change model",s:"only if needed",tone:"g"},{t:"Ship the cheapest",s:"that passes",tone:"t"}],{cols:2,w:400,bh:60,stepped:true,aria:"Choosing a setup: bar, test, read failures, raise effort, change model, ship the cheapest that passes"});
  E["17.5"]={plain:"<p>There is no best model. There is a cheapest setup that does <em>your</em> job well enough, and a small test finds it.</p><p>You have two dials: which model, and how hard it works. The second is called <b>effort</b>. Turn it first, because it's cheaper.</p>",
   map:[["Walking around in three pairs","Testing three setups on real examples"],["«It must not hurt»","Your pass mark"],["The cheapest pair that fits","The setup you ship"]],
   breaks:"You can feel a shoe in a minute. A model that's wrong one time in ten feels fine in a quick try, so you need about 20 examples.",
   viz:{svg:s.svg(),cap:"The order matters. Most «weak model» problems end at step 3.",steps:["Write the pass mark down before you see a score.","Run your best guess, one step cheaper and one step stronger.","If the facts were missing, fix the prompt or the data.","If it rushed, raise effort by one level and run the test again.","Still failing? Move up one model, at its default effort.","Take the cheapest one that passes, and keep the test for next time."]},
   play:drill("model"),line:"Set the bar, test on real examples, ship the cheapest that passes."};
})();

(function(){
  var s=VZ.flow([{t:"Check",s:"one real request",tone:"r"},{t:"Hunt quiet changes",s:"effort, content[0]",tone:"v"},{t:"Run your test",s:"old against new",tone:"b"},{t:"5% of traffic",s:"watch stop reasons",tone:"g"},{t:"Everyone",s:"old name kept ready",tone:"t"}],{cols:2,w:400,bh:60,stepped:true,aria:"Upgrade path: check, hunt quiet changes, test, small traffic, everyone"});
  E["17.6"]={plain:"<p>New Claude models sometimes stop accepting old settings. The 5.6 models always think, so you can't switch that off, and several older options now return an error.</p><p>Loud errors are easy. The quiet changes, such as a new default, are the ones that hurt. This lesson covers both.</p>",
   map:[["Old cheat codes that stopped working","Settings that now return an error"],["New buttons","Effort, strict tools, async tools"],["Testing on a spare save","Trying 5% of traffic first"],["Keeping the old save","A written way back"]],
   breaks:"A game update arrives whether you want it or not. Here you choose when to move, until the old model is retired. Check the retirement dates.",
   viz:{svg:s.svg(),cap:"Five steps, in this order. Never change the model name and hope.",steps:["Paste one real request (without your key) in the checker and fix what it finds.","Look for effort that was never set, code that reads content[0], small max_tokens and edited history.","Run the same questions on the old and new model. Compare score, cost and speed.","Send a small share of real users first and watch errors and stop reasons.","Then move everyone, and keep the old model name in a setting so you can go back."]},
   play:drill("preflight"),line:"Check the request, run your test, move slowly, keep a way back."};
})();

(function(){
  var s=VZ.scene(400,250,"A mod sits between Claude and the edit tool and can stop the call");
  var c=s.box(14,20,120,56,"Claude","wants to edit","a"),m=s.box(14,130,150,64,"Your mod","on('tool.call')","v"),ok=s.box(250,100,136,54,"Edit runs","work/june.csv","e"),no=s.box(250,178,136,58,"Stopped","originals/june.csv","r");
  s.link(c,m);s.link(m,ok,"next(e)",{ly:-10});s.link(m,no,"deny",{ly:10});
  s.path("M318 98 V48 H140",{dash:1});s.label(240,48,"Claude reads the result");
  E["17.7"]={plain:"<p>A <b>mod</b> is a small program that runs inside Claude Code. It can add a command, change the screen or stop an action before it happens.</p><p>You'll build one that protects a folder. It takes four short files, and a test proves that it works. If you've never coded, let Claude Code type while you read.</p>",
   map:[["The house","Claude Code"],["The stair gate","Your mod"],["Pushing on it to check","The automatic test"],["The other staircase","The shell, which this gate doesn't cover"]],
   breaks:"A stair gate can only block. A mod can do anything you can do on your computer, so never install one you haven't read.",
   viz:{svg:s.svg(),cap:"Your code sees each edit first. It lets it through with next(e), or stops it with a reason that Claude can act on."},
   line:"Pick the moment, let good actions through, stop bad ones with a helpful reason."};
})();
})();
