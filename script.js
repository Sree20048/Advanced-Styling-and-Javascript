// Theme Toggle
const themeBtn=document.getElementById('themeToggle');
themeBtn.addEventListener('click',()=>{
    if(document.body.classList.contains('night')){
        document.body.classList.remove('night');document.body.classList.add('day');themeBtn.textContent='🌙';
    } else {
        document.body.classList.remove('day');document.body.classList.add('night');themeBtn.textContent='☀️';
    }
});
document.body.classList.add('night');themeBtn.textContent='🌙';

// Pages
const page1=document.getElementById('page1');
const page2=document.getElementById('page2');
const page3=document.getElementById('page3');

// Login
const loginBtn=document.getElementById('loginBtn');
const usernameInput=document.getElementById('username');
let username='';
loginBtn.addEventListener('click',()=>{
    if(usernameInput.value.trim()==='') return;
    username=usernameInput.value.trim();
    page1.classList.add('hide');
    page2.classList.remove('hide');
    startQuiz();
});

// Questions
const questions=[
{q:"What is 2+2?", a:["3","6","4","5"], correct:2},
{q:"Capital of France?", a:["Paris","London","Berlin","Rome"], correct:0},
{q:"JS full form?", a:["Java Script","JavaSystem","JustScript","JServer"], correct:0},
{q:"5*5=?", a:["10","20","25","30"], correct:2},
{q:"HTML stands for?", a:["HyperText Markup Language","HighText Markup","HyperText Markdown","None"], correct:0},
{q:"CSS full form?", a:["Cascading Style Sheets","Colorful Style Sheets","Creative Style Sheets","None"], correct:0},
{q:"Which company made JS?", a:["Netscape","Microsoft","Google","Apple"], correct:0},
{q:"React is?", a:["Library","Framework","Language","None"], correct:0},
{q:"CSS used for?", a:["Styling","Logic","Database","Server"], correct:0},
{q:"HTML used for?", a:["Structure","Styling","Logic","Database"], correct:0}
];

let currentQ=0, score=0, timerInterval;
const questionEl=document.getElementById('question');
const answersEl=document.getElementById('answers');
const nextBtn=document.getElementById('nextBtn');
const scoreEl=document.getElementById('score');
const leaderboardList=document.getElementById('leaderboardList');
const progressBar=document.getElementById('progressBar');
const progressText=document.getElementById('progress');
const timerEl=document.getElementById('timer');

// Flower Effect
function spawnFlower(x,y){
    const flower=document.createElement('div');
    flower.classList.add('flower');
    flower.style.left=x+'px';
    flower.style.top=y+'px';
    flower.style.animationDuration=(Math.random()*2+3)+'s';
    document.body.appendChild(flower);
    setTimeout(()=>flower.remove(),5000);
}

// Start Quiz
function startQuiz(){ currentQ=0; score=0; showQuestion(); }

// Show Question
function showQuestion(){
    clearInterval(timerInterval);
    const q=questions[currentQ];
    questionEl.textContent=q.q;
    answersEl.innerHTML='';

    // Shuffle answers
    const options=q.a.map((text,i)=>({text,index:i}));
    for(let i=options.length-1;i>0;i--){
        let j=Math.floor(Math.random()*(i+1));
        [options[i],options[j]]=[options[j],options[i]];
    }

    options.forEach(opt=>{
        const btn=document.createElement('button');
        btn.textContent=opt.text;
        btn.classList.add('answer-btn');
        btn.addEventListener('click',()=>checkAnswer(opt.index,btn));
        answersEl.appendChild(btn);
    });

    nextBtn.style.display='none';
    startTimer();
    progressBar.style.width=((currentQ/questions.length)*100)+'%';
    progressText.textContent=`Question ${currentQ+1} of ${questions.length}`;
}

// Check Answer
function checkAnswer(index, clickedBtn){
    clearInterval(timerInterval);
    const q = questions[currentQ];
    const buttons = document.querySelectorAll('.answer-btn');

    // Disable all buttons
    buttons.forEach(btn => btn.disabled = true);

    const correctBtn = buttons[q.correct];

    if(index === q.correct){
        clickedBtn.classList.add('correct');
        const rect=clickedBtn.getBoundingClientRect();
        spawnFlower(rect.left + rect.width/2, rect.top);
        score++;
        confetti({particleCount:100,spread:100,origin:{y:0.6},colors:['#00ffea','#0ff'],scalar:1.2});
    } else if(index !== -1){
        clickedBtn.classList.add('wrong');
        correctBtn.classList.add('correct');
    } else {
        correctBtn.classList.add('correct');
    }

    nextBtn.style.display='block';
}

// Timer
function startTimer(){
    let time=15;
    timerEl.textContent=`Time: ${time}s`;
    timerInterval=setInterval(()=>{
        time--;
        timerEl.textContent=`Time: ${time}s`;
        if(time<=0){ clearInterval(timerInterval); checkAnswer(-1,document.querySelector('.answer-btn')); }
    },1000);
}

// Next Button
nextBtn.addEventListener('click',()=>{
    currentQ++;
    if(currentQ<questions.length) showQuestion();
    else showResult();
});

// Show Result
function showResult(){
    page2.classList.add('hide'); page3.classList.remove('hide');
    scoreEl.textContent=`${score}/${questions.length}`;
    leaderboardList.innerHTML=`<li>${username}: ${score}</li>`;

    // Flower celebration
    for(let i=0;i<10;i++){
        const x=Math.random()*window.innerWidth;
        const y=Math.random()*-50;
        spawnFlower(x,y);
    }
}

// Restart
document.getElementById('restart').addEventListener('click',()=>{
    page3.classList.add('hide'); page1.classList.remove('hide'); usernameInput.value='';
});

// Joke API
const jokeBtn=document.getElementById('jokeBtn');
const jokeEl=document.getElementById('joke');
jokeBtn.addEventListener('click',async()=>{
    const res=await fetch('https://icanhazdadjoke.com/',{headers:{'Accept':'application/json'}});
    const data=await res.json();
    jokeEl.textContent=data.joke;
});