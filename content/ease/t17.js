/* Track 17 (Think Like an Expert). Added 2026-12-30. */
(function(){
var E=window.EASE, VZ=window.VZ;
(function(){
  var s=VZ.flow([{t:"The need",s:"why do they\nwant this?",tone:"b"},{t:"Done looks like",s:"what will they\nhold in their hand?",tone:"g"},{t:"My guesses",s:"said out loud",tone:"v"},{t:"One question",s:"only if it changes\nthe whole plan",tone:"a"}],{cols:2,bh:76,gy:34,stepped:true,aria:"Four boxes to fill before starting any job"});
  E["17.1"]={plain:"<p>When someone asks for something, their words are only the top of it. Underneath is what they really need.</p><p>Experts spend one minute finding that before they start. They picture the finished thing, say their guesses out loud, and ask a question only if the answer would change the plan.</p><p>Do the same for Claude when you write to it, and it won't have to guess.</p>",
   map:[["«I'm hungry»","The words of the request"],["Dinner, a biscuit, or attention?","The real need"],["Seeing her smile","What done looks like"]],
   breaks:"You know your sister well. You may not know the person asking, so your guesses need saying out loud.",
   viz:{svg:s.svg(),cap:"One minute, four boxes.",steps:["Ask why they want it. The reason shapes everything after it.","Picture the finished thing. If you can't, you're not ready to start.","Notice what you're guessing, and say it.","Ask one question, but only if the answer would change your plan."]},
   line:"Find out what they really need before you start, and tell Claude the same things."};
})();
(function(){
  var W=400,s=VZ.scene(W,270,"A ladder of proof with five steps from hope at the bottom to trying to break it at the top"),R=[["5","Tried to break it","on the real thing","e"],["4","Matches a known answer","worked out by hand","e"],["3","It ran","no crash","g"],["2","I looked at it","looks right","b"],["1","It should work","a hope","r"]];
  R.forEach(function(r,i){s.box(60,12+i*50,280,42,r[0]+" · "+r[1],r[2],r[3],{rx:8,step:4-i})});
  s.path("M30 252 V20",{});s.text(372,130,"stronger\n↑","sm");
  E["17.2"]={plain:"<p>A wrong answer can sound just as good as a right one. So how it sounds tells you very little.</p><p>What helps is <b>proof</b>: go to the real thing, and compare it with an answer you already know.</p><p>And if your check says something surprising, test the check first. Checks can be broken too.</p>",
   map:[["«I did my homework»","A claim"],["The notebook","The proof"],["The answers at the back of the book","A known answer to compare with"]],
   breaks:"Homework has one right answer. Real work often doesn't, so sometimes a strong clue is the best you can get. Then say so.",
   viz:{svg:s.svg(),cap:"Climb as high as the job deserves.",steps:["«It should work.» That's a hope.","You read it carefully. Better, but eyes skip things.","It ran without crashing. But is the answer right?","It matches an answer you worked out yourself. Strong.","You tried to break it in the real place, and couldn't. Strongest."]},
   line:"Don't trust how sure it sounds; look for proof you can see."};
})();
(function(){
  var s=VZ.flow([{t:"Read the guide",s:"find «breaking\nchanges»",tone:"b"},{t:"Fix the loud",s:"things that crash",tone:"r"},{t:"Test your own 20",s:"finds the quiet ones",tone:"g"},{t:"Move a little",s:"watch, then\nmove the rest",tone:"t"}],{cols:2,bh:76,gy:34,loop:"keep a way back",aria:"Four upgrade steps with a way back"});
  E["17.3"]={plain:"<p>New Claude models come out every few months. They're usually better, but some rules change.</p><p>Some changes are <b>loud</b>: your code crashes, so you know. Others are <b>quiet</b>: everything runs, but a bit differently. Quiet ones are the dangerous kind.</p><p>So read the list of changes, test on your own examples, and move slowly, with a way to go back.</p>",
   map:[["The new teacher","The new model"],["Her list of rules","The migration guide"],["A practice test before the exam","Your own 20 examples"]],
   breaks:"You can't go back to last year's teacher. With a model you usually can, until the old one is switched off.",
   viz:{svg:s.svg(),cap:"The same steps work for every upgrade, not just this one."},
   line:"Loud changes crash and quiet ones hide, so test before you switch."};
})();
(function(){
  var s=VZ.scene(400,236,"A fair test: the same question goes to setting A and setting B, and you compare the results");
  var a=s.box(14,82,110,64,"Same question",null,"b"),b=s.box(152,20,108,64,"Setting A","effort: low","t"),c=s.box(152,144,108,64,"Setting B","effort: high","v"),d=s.box(288,82,100,64,"Compare","answer, tokens,\ncost","a");
  s.link(a,b);s.link(a,c);s.link(b,d);s.link(c,d);s.text(200,226,"change one thing only","sm h");
  E["17.4"]={plain:"<p>This lesson has a real control desk. Type a question, choose two settings, and see two real answers from Claude next to each other.</p><p>You'll also see the <b>tokens</b> each one used and what it cost.</p><p>Guess first. Then change only one thing. That's how you learn what each setting really does.</p>",
   map:[["The kitchen","The live lab"],["Changing only the salt","Changing one setting"],["Tasting both bowls","Comparing two answers"]],
   breaks:"Two bowls from one pot taste the same. Claude can answer differently each time, so run it more than once.",
   viz:{svg:s.svg(),cap:"A fair test: everything the same except one thing."},
   line:"Change one thing, run it twice, and look at the answer and the price."};
})();
(function(){
  var s=VZ.cycle([{t:"You try",s:"first, alone",tone:"b"},{t:"Claude helps",s:"one improvement",tone:"a"},{t:"You try again",tone:"g"},{t:"One line",s:"«Today I learned»",tone:"v"}],{h:290,center:"15 minutes\na day",aria:"The daily practice loop"});
  E["17.5"]={plain:"<p>You get good at things by doing them often, not by reading about them once.</p><p>So here are 30 small jobs, about 15 minutes each. You try first, then Claude helps you improve, then you try again.</p><p>By the end you'll be helping other people with it. That's how you know you've really learned.</p>",
   map:[["Wobbling on a bicycle","The first few drills"],["Someone jogging beside you","Claude as your coach"],["Riding without thinking","Skill"]],
   breaks:"Once you can ride a bicycle, you're done. Claude keeps changing, so keep a little practice going.",
   viz:{svg:s.svg(),cap:"The same small loop, every day."},
   line:"Fifteen minutes of real practice a day beats a whole weekend of reading."};
})();
})();
