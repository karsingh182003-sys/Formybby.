function setPage(html){
    document.getElementById("app").innerHTML = html;
}

window.onload = function(){
    homePage();
};

function homePage(){
setPage(`
<div class="card">
<h1>❤️ For My Baby ❤️</h1>

<p>
I made something special just for you...
<br><br>
Tap the button below.
</p>

<button onclick="welcomePage()">
Open My Surprise ❤️
</button>

</div>
`);
}

function welcomePage(){
setPage(`
<div class="card">

<h1>🌹 Welcome Baby 🌹</h1>

<p>
This isn't just a website...
<br><br>
It's a small piece of my heart.
❤️
</p>

<button onclick="passwordPage()">
I'm Ready ❤️
</button>

</div>
`);
}

function passwordPage(){
setPage(`
<div class="card">

<h1>🔐 Secret Entry 🔐</h1>

<p>Only my baby can enter.</p>

<input
id="password"
type="password"
placeholder="Enter Password">

<br><br>

<button onclick="checkPassword()">
Unlock ❤️
</button>

</div>
`);
}

function checkPassword(){

let pass=document.getElementById("password").value;

if(pass==="100126"){
marvelQuestion();
}else{
alert("Wrong Password ❤️");
}

}

function marvelQuestion(){

setPage(`
<div class="card">

<h1>❤️ One Question ❤️</h1>

<p>
Let's see how well you know me 🤭
</p>

<h2>
Which Marvel movie does Karan love the most?
</h2>

<button onclick="deletePrank()">
Avengers: Endgame
</button>

<br><br>

<button onclick="deletePrank()">
Infinity War ❤️
</button>

</div>
`);
}

function deletePrank(){

setPage(`
<div class="card">

<h1>⚠️ Wrong Answer!</h1>

<p id="loading">

Deleting Website...

<br><br>

0%

</p>

</div>
`);

let percent=0;

let timer=setInterval(function(){

percent+=5;

document.getElementById("loading").innerHTML=
"Deleting Website...<br><br>"+percent+"%";

if(percent>=100){

clearInterval(timer);

setPage(`
<div class="card">

<h1>😂 Got You! ❤️</h1>

<p>

Did you really think I'd delete our memories?

<br><br>

Never! ❤️

</p>

<button onclick="loveQuestion()">

Continue ❤️

</button>

</div>
`);

}

},100);

}

function loveQuestion(){

setPage(`
<div class="card">

<h1>❤️ One Last Question ❤️</h1>

<p>

Before entering my heart...

Answer honestly. 🥹

</p>

<h2>

Do you love Karan? ❤️

</h2>

<button onclick="destinyPage()">

YES ❤️

</button>

<br><br>

<button id="noBtn">

NO 😏

</button>

</div>
`);

setTimeout(function(){

const noBtn=document.getElementById("noBtn");

function move(){

noBtn.style.position="fixed";
noBtn.style.left=(Math.random()*70+10)+"%";
noBtn.style.top=(Math.random()*70+10)+"%";

}

noBtn.addEventListener("mouseover",move);

noBtn.addEventListener("touchstart",function(e){

e.preventDefault();

move();

});

},100);

}

function destinyPage(){

setPage(`
<div class="card">

<h1>✨ Destiny ✨</h1>

<p>

Some stories aren't written by luck...

<br><br>

They're written by destiny.

<br><br>

Meeting you was the best thing that ever happened to me. ❤️

</p>

<button onclick="ourStory()">

Continue ❤️

</button>

</div>
`);

}

function ourStory(){

setPage(`
<div class="card">

<h1>💖 Our Story 💖</h1>

<p>

It all started with a simple conversation...

<br><br>

Little did we know...

it would become the most beautiful chapter of our lives.

❤️

</p>

<div class="gallery">

<img src="photo1.jpg">

<img src="photo2.jpg">

<img src="photo3.jpg">

</div>

<p>

📸 Swipe to see our memories ❤️

</p>

<button onclick="youAndMe()">

Next ❤️

</button>

</div>
`);

}

function youAndMe(){

setPage(`
<div class="card">

<h1>💕 You & Me 💕</h1>

<p>

Meeting you was the best thing that ever happened to me.

<br><br>

Your smile makes my day.

Your hugs feel like home.

Your happiness is my happiness.

❤️

</p>

<button onclick="timelinePage()">

Our Journey ❤️

</button>

</div>
`);

}

function timelinePage(){

setPage(`
<div class="card">

<h1>🌸 Our Journey 🌸</h1>

<p>

❤️ First Conversation

<br><br>

☕ First Date

<br><br>

📸 First Selfie

<br><br>

🎬 First Movie

<br><br>

🥰 Fell in Love

<br><br>

💍 Forever Together

</p>

<button onclick="proposalPage()">

Next ❤️

</button>

</div>
`);

}

function proposalPage(){

setPage(`
<div class="card">

<h1>💍 One Question... 💍</h1>

<p>

I don't just want today...

<br><br>

I want every tomorrow with you.

❤️

</p>

<h2>

Will you always be my favorite person? 🥹❤️

</h2>

<button onclick="reasonsPage()">

YES ❤️

</button>

<br><br>

<button id="noBtn2">

NOT YET 😏

</button>

</div>
`);

setTimeout(function(){

const btn=document.getElementById("noBtn2");

function move(){

btn.style.position="fixed";
btn.style.left=(Math.random()*70+10)+"%";
btn.style.top=(Math.random()*70+10)+"%";

}

btn.addEventListener("mouseover",move);

btn.addEventListener("touchstart",function(e){

e.preventDefault();
move();

});

},100);

}

function reasonsPage(){

setPage(`
<div class="card">

<h1>❤️ 20 Reasons Why I Love You ❤️</h1>

<p style="text-align:left;line-height:2;">

❤️ Your smile.<br><br>

❤️ Your eyes.<br><br>

❤️ The way you care for me.<br><br>

❤️ Your kindness.<br><br>

❤️ You make me laugh.<br><br>

❤️ You understand me.<br><br>

❤️ You support me.<br><br>

❤️ You believe in me.<br><br>

❤️ Every hug feels like home.<br><br>

❤️ Every moment with you is special.<br><br>

❤️ You make ordinary days magical.<br><br>

❤️ You're my peace.<br><br>

❤️ You're my best friend.<br><br>

❤️ I trust you.<br><br>

❤️ I love dreaming with you.<br><br>

❤️ You're my safe place.<br><br>

❤️ You're my favorite person.<br><br>

❤️ I choose you every day.<br><br>

❤️ I can't imagine life without you.<br><br>

❤️ Because you're YOU.

</p>

<button onclick="futurePage()">
Next ❤️
</button>

</div>
`);

}

function futurePage(){

setPage(`
<div class="card">

<h1>🌍 Our Future ❤️</h1>

<p>

🏠 Dream Home<br><br>

✈️ Travel Together<br><br>

🐶 Have a Cute Pet<br><br>

🎂 Celebrate Every Birthday<br><br>

👴 Grow Old Together ❤️

</p>

<button onclick="finalPage()">
Forever ❤️
</button>

</div>
`);

}

function finalPage(){

setPage(`
<div class="card">

<h1>💖 Forever ❤️</h1>

<p>

Out of billions of people...

<br><br>

I found you.

<br><br>

And I'll choose you...

Every single day.

❤️

</p>

<h2>❤️ Together Since ❤️</h2>

<div class="timer">

<span id="days">0</span> Days ❤️<br>

<span id="hours">0</span> Hours ❤️<br>

<span id="minutes">0</span> Minutes ❤️<br>

<span id="seconds">0</span> Seconds ❤️

</div>

<br>

<h2>Forever Yours,<br>Karan ❤️</h2>

<button onclick="homePage()">

Start Again ❤️

</button>

</div>
`);

}

setInterval(function(){

const start=new Date("2026-01-10T00:00:00");

const now=new Date();

const diff=now-start;

const days=Math.floor(diff/86400000);

const hours=Math.floor(diff/3600000)%24;

const minutes=Math.floor(diff/60000)%60;

const seconds=Math.floor(diff/1000)%60;

if(document.getElementById("days")){

document.getElementById("days").textContent=days;
document.getElementById("hours").textContent=hours;
document.getElementById("minutes").textContent=minutes;
document.getElementById("seconds").textContent=seconds;

}

},1000);

setInterval(function(){

const heart=document.createElement("div");

heart.className="heart";

heart.innerHTML="❤️";

heart.style.left=Math.random()*100+"vw";

document.body.appendChild(heart);

setTimeout(function(){

heart.remove();

},6000);

},700);