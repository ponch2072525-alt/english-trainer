const $=id=>document.getElementById(id),SIZE=10;
let s=JSON.parse(localStorage.getItem("et-state")||"{}");s.known??=[];s.review??=[];s.start??=new Date().toISOString().slice(0,10);s.last??="";s.streak??=0;
let idx=0,tab="learn",quiz=[],qIndex=0,score=0,answered=false;
let matchPairs=[],matchSelected=null,matchFound=[],matchMistakes=0;
const save=()=>localStorage.setItem("et-state",JSON.stringify(s)),day=()=>Math.max(1,Math.floor((new Date().setHours(12,0,0,0)-new Date(s.start+"T12:00:00"))/86400000)+1),today=()=>DATA.slice((day()-1)*SIZE,day()*SIZE),id=w=>w[0];
function render(){
 let now=new Date().toISOString().slice(0,10);if(s.last!==now){let y=new Date();y.setDate(y.getDate()-1);s.streak=s.last===y.toISOString().slice(0,10)?s.streak+1:1;s.last=now;save()}
 let list=today();if(!list.length){$("day").textContent="УСІ 100 СЛІВ";$("count").textContent="Курс завершено 🎉";$("pct").textContent="100%";$("bar").style.width="100%";}else{
 idx=Math.min(idx,list.length-1);let w=list[idx],n=list.filter(x=>s.known.includes(id(x))).length,p=Math.round(n/list.length*100);
 $("day").textContent="ДЕНЬ "+day();$("index").textContent=(idx+1)+" / "+list.length;
 ["word","translation","pron","type","example","exampleUk"].forEach((k,i)=>$(k).textContent=w[i===0?0:i===1?1:i===2?2:i===3?3:i===4?4:5]);
 $("count").textContent=n+" із "+list.length;$("pct").textContent=p+"%";$("bar").style.width=p+"%";
 $("known").textContent=s.known.includes(id(w))?"Вивчено ✓":"Вивчив ✓";$("again").textContent=s.review.includes(id(w))?"У списку повторення":"↻ Повторити";
 $("dots").textContent=list.map((x,i)=>s.known.includes(id(x))?"●":i===idx?"◆":"·").join(" ");
 }
 $("streak").textContent=s.streak;$("date").textContent=new Date().toLocaleDateString("uk-UA",{day:"numeric",month:"short"});
 $("reviewN").textContent=s.review.length;$("reviewN2").textContent=s.review.length;$("knownN").textContent=s.known.length;$("daysN").textContent=Math.min(day(),10);
 $("knownList").innerHTML=DATA.filter(x=>s.known.includes(id(x))).map(x=>`<div class="list-item"><b>${x[0]}</b><small>${x[1]}</small></div>`).join("");
 $("reviewList").innerHTML=DATA.filter(x=>s.review.includes(id(x))).map(x=>`<div class="list-item"><button data-r="${x[0]}" class="tiny-action">Вивчив ✓</button><b>${x[0]}</b><small>${x[1]}</small></div>`).join("");
 $("emptyKnown").hidden=s.known.length>0;$("emptyReview").hidden=s.review.length>0;
 document.querySelectorAll("[data-r]").forEach(b=>b.onclick=()=>{s.review=s.review.filter(x=>x!==b.dataset.r);if(!s.known.includes(b.dataset.r))s.known.push(b.dataset.r);save();render()});
}
$("prev").onclick=()=>{idx=Math.max(0,idx-1);render()};$("next").onclick=()=>{idx=Math.min(today().length-1,idx+1);render()};
$("known").onclick=()=>{if(!today().length)return;let k=id(today()[idx]);if(!s.known.includes(k))s.known.push(k);s.review=s.review.filter(x=>x!==k);save();if(idx<today().length-1)idx++;render()};
$("again").onclick=()=>{if(!today().length)return;let k=id(today()[idx]);if(!s.review.includes(k))s.review.push(k);save();if(idx<today().length-1)idx++;render()};
document.querySelectorAll("nav button").forEach(b=>b.onclick=()=>{tab=b.dataset.tab;["learn","review","quiz","dict"].forEach(t=>$(t).hidden=t!==tab);document.querySelectorAll("nav button").forEach(x=>x.classList.toggle("active",x===b));render()});
const themeKey="et-theme";function setTheme(t){document.documentElement.dataset.theme=t;$("themeToggle").textContent=t==="dark"?"☀":"☾";localStorage.setItem(themeKey,t)}
setTheme(localStorage.getItem(themeKey)||"light");$("themeToggle").onclick=()=>setTheme(document.documentElement.dataset.theme==="dark"?"light":"dark");
function startQuiz(){quiz=[...DATA].sort(()=>Math.random()-.5).slice(0,10);qIndex=0;score=0;answered=false;$("quizIntro").hidden=true;$("quizResult").hidden=true;$("quizPlay").hidden=false;showQuestion()}
function showQuestion(){
 answered=false;let w=quiz[qIndex],reverse=Math.random()<.5,correct=reverse?w[0]:w[1],prompt=reverse?w[1]:w[0];
 $("quizProgress").textContent=`Питання ${qIndex+1} / 10`;$("quizScore").textContent=`${score} правильних`;$("quizQuestion").textContent=prompt;
 let pool=DATA.filter(x=>x[0]!==w[0]).sort(()=>Math.random()-.5).slice(0,3).map(x=>reverse?x[0]:x[1]);let answers=[correct,...pool].sort(()=>Math.random()-.5);
 $("quizAnswers").innerHTML=answers.map(a=>`<button class="answer">${a}</button>`).join("");$("quizFeedback").textContent="";$("quizNext").hidden=true;
 document.querySelectorAll(".answer").forEach(b=>b.onclick=()=>{if(answered)return;answered=true;let ok=b.textContent===correct;if(ok)score++;b.classList.add(ok?"correct":"wrong");document.querySelectorAll(".answer").forEach(x=>{x.disabled=true;if(x.textContent===correct)x.classList.add("correct")});$("quizFeedback").textContent=ok?"Правильно! Чудова робота 🎉":`Правильна відповідь: ${correct}`;$("quizScore").textContent=`${score} правильних`;$("quizNext").hidden=false;$("quizNext").textContent=qIndex===9?"Результат →":"Далі →"});
}
$("startQuiz").onclick=startQuiz;$("restartQuiz").onclick=startQuiz;$("quizNext").onclick=()=>{if(qIndex<9){qIndex++;showQuestion()}else{$("quizPlay").hidden=true;$("quizResult").hidden=false;$("resultScore").textContent=`${score} / 10`;$("resultText").textContent=score>=9?"Блискуче! Ти чудово знаєш слова.":score>=7?"Дуже добре! Ще трохи практики — і буде ідеально.":score>=5?"Непогано! Повтори слова й спробуй ще раз.":"Не здавайся — повторення зробить свою справу 💪"}};
document.querySelectorAll("[data-exercise]").forEach(b=>b.onclick=()=>{document.querySelectorAll("[data-exercise]").forEach(x=>x.classList.toggle("active",x===b));$("choiceExercise").hidden=b.dataset.exercise!=="choice";$("matchExercise").hidden=b.dataset.exercise!=="match";if(b.dataset.exercise==="match")startMatching()});
function startMatching(){
 matchPairs=[...DATA].sort(()=>Math.random()-.5).slice(0,5);matchSelected=null;matchFound=[];matchMistakes=0;
 const eng=[...matchPairs].sort(()=>Math.random()-.5),uk=[...matchPairs].sort(()=>Math.random()-.5);
 $("matchEnglish").innerHTML=eng.map(w=>`<button class="match-tile" data-side="en" data-word="${w[0]}">${w[0]}</button>`).join("");
 $("matchUkrainian").innerHTML=uk.map(w=>`<button class="match-tile" data-side="uk" data-word="${w[0]}">${w[1]}</button>`).join("");
 $("matchFeedback").textContent="";$("nextMatch").hidden=true;updateMatchProgress();
 document.querySelectorAll(".match-tile").forEach(b=>b.onclick=()=>chooseMatch(b));
}
function updateMatchProgress(){$("matchProgress").textContent=`Знайдено ${matchFound.length} із 5 пар`;$("matchMistakes").textContent=`Помилок: ${matchMistakes}`}
function chooseMatch(b){
 const word=b.dataset.word;if(matchFound.includes(word))return;
 if(!matchSelected){matchSelected=b;b.classList.add("selected");return}
 if(matchSelected===b){b.classList.remove("selected");matchSelected=null;return}
 if(matchSelected.dataset.side===b.dataset.side){matchSelected.classList.remove("selected");matchSelected=b;b.classList.add("selected");return}
 if(matchSelected.dataset.word===word){[matchSelected,b].forEach(x=>{x.classList.remove("selected");x.classList.add("matched");x.disabled=true});matchFound.push(word);$("matchFeedback").textContent="Є пара! Чудово 🎉";matchSelected=null;updateMatchProgress();if(matchFound.length===5){$("matchFeedback").textContent="Усі пари знайдено! Молодець 🏆";$("nextMatch").hidden=false}}
 else{matchMistakes++;$("matchFeedback").textContent="Не збігається. Спробуй ще раз 🙂";matchSelected.classList.remove("selected");matchSelected=null;updateMatchProgress()}
}
$("nextMatch").onclick=startMatching;
$("reset").onclick=()=>{if(confirm("Скинути весь прогрес?")){localStorage.removeItem("et-state");location.reload()}};
render();
