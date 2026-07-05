/* ===================================================
   I'M SORRY WEBSITE
   SCRIPT.JS PART 1
   Made by Waleed ❤️
=================================================== */

"use strict";

/* ==========================
ELEMENTS
========================== */

const pages = document.querySelectorAll(".page");

const nextBtns = document.querySelectorAll(".nextBtn");

const restartBtn = document.getElementById("restartBtn");

const loader = document.getElementById("loader");

const musicBtn = document.getElementById("musicBtn");

const bgMusic = document.getElementById("bgMusic");

const typingText = document.getElementById("typingText");

/* ==========================
LOADER
========================== */

window.addEventListener("load",()=>{

setTimeout(()=>{

loader.style.opacity="0";

loader.style.visibility="hidden";

},1800);

});

/* ==========================
PAGE CHANGE
========================== */

function showPage(id){

pages.forEach(page=>{

page.classList.remove("active");

});

document.getElementById(id).classList.add("active");

window.scrollTo({

top:0,

behavior:"smooth"

});

}

/* ==========================
NEXT BUTTONS
========================== */

nextBtns.forEach(btn=>{

btn.addEventListener("click",()=>{

const next=btn.dataset.next;

showPage(next);

if(next==="page2"){

setTimeout(typeWriter,400);

}

});

});

/* ==========================
RESTART
========================== */

restartBtn.addEventListener("click",()=>{

showPage("page1");

});

/* ==========================
TYPEWRITER
========================== */

const letter=

`Jan...

Main dil se maafi chahta hoon.

Main jaanta hoon ke maine tumhe hurt kiya.

Har din mujhe apni galti ka ehsaas hota hai.

Main sirf itna chahta hoon...

Ek mauka...

Taake main sab theek kar sakun.

I Love You ❤️`;

let i=0;

function typeWriter(){

typingText.innerHTML="";

i=0;

write();

}

function write(){

if(i<letter.length){

typingText.innerHTML+=letter.charAt(i);

i++;

setTimeout(write,35);

}

}

/* ==========================
MUSIC
========================== */

musicBtn.addEventListener("click",()=>{

if(bgMusic.paused){

bgMusic.play();

musicBtn.classList.add("active");

musicBtn.innerHTML="⏸";

}else{

bgMusic.pause();

musicBtn.classList.remove("active");

musicBtn.innerHTML="🎵";

}

});

console.log("Script Part 1 Loaded ❤️");
/* ===================================================
   SCRIPT.JS PART 2
=================================================== */

/* ==========================
GALLERY
========================== */

const galleryImage =
document.getElementById("galleryImage");

const prevPhoto =
document.getElementById("prevPhoto");

const nextPhoto =
document.getElementById("nextPhoto");

const photoCount =
document.getElementById("photoCount");

const photos=[

"photo1.jpg",

"photo2.jpg",

"photo3.jpg",

"photo4.jpg",

"photo5.jpg"

];

let currentPhoto=0;

/* ==========================
UPDATE PHOTO
========================== */

function updatePhoto(){

galleryImage.style.opacity="0";

setTimeout(()=>{

galleryImage.src=photos[currentPhoto];

photoCount.innerHTML=

(currentPhoto+1)+" / "+photos.length;

galleryImage.style.opacity="1";

},180);

}

/* ==========================
NEXT
========================== */

nextPhoto.addEventListener("click",()=>{

currentPhoto++;

if(currentPhoto>=photos.length){

currentPhoto=0;

}

updatePhoto();

});

/* ==========================
PREVIOUS
========================== */

prevPhoto.addEventListener("click",()=>{

currentPhoto--;

if(currentPhoto<0){

currentPhoto=photos.length-1;

}

updatePhoto();

});

/* ==========================
AUTO SLIDE
========================== */

setInterval(()=>{

const activePage=

document.querySelector(".page.active");

if(activePage.id==="page3"){

currentPhoto++;

if(currentPhoto>=photos.length){

currentPhoto=0;

}

updatePhoto();

}

},5000);

/* ==========================
MOBILE SWIPE
========================== */

let startX=0;

galleryImage.addEventListener(

"touchstart",

(e)=>{

startX=e.touches[0].clientX;

}

);

galleryImage.addEventListener(

"touchend",

(e)=>{

let endX=

e.changedTouches[0].clientX;

if(startX-endX>50){

currentPhoto++;

if(currentPhoto>=photos.length){

currentPhoto=0;

}

updatePhoto();

}

if(endX-startX>50){

currentPhoto--;

if(currentPhoto<0){

currentPhoto=

photos.length-1;

}

updatePhoto();

}

}

);

/* ==========================
KEYBOARD SUPPORT
========================== */

document.addEventListener(

"keydown",

(e)=>{

const activePage=

document.querySelector(".page.active");

if(activePage.id!=="page3") return;

if(e.key==="ArrowRight"){

nextPhoto.click();

}

if(e.key==="ArrowLeft"){

prevPhoto.click();

}

}

/* ==========================
FIRST IMAGE
========================== */

updatePhoto();

console.log("Gallery Ready ❤️");
/* ===================================================
   SCRIPT.JS PART 3 (FINAL)
   Made by Waleed ❤️
===================================================*/

/* ==========================
FLOATING HEARTS
========================== */

const heartsContainer =
document.getElementById("heartsContainer");

function createHeart(){

const heart =
document.createElement("div");

heart.className = "floatingHeart";

heart.innerHTML = "❤️";

heart.style.left =
Math.random()*100+"vw";

heart.style.fontSize =
(18+Math.random()*18)+"px";

heart.style.animationDuration =
(5+Math.random()*4)+"s";

heartsContainer.appendChild(heart);

setTimeout(()=>{

heart.remove();

},9000);

}

setInterval(createHeart,900);

/* ==========================
FLOWERS
========================== */

const petalsContainer =
document.getElementById("petalsContainer");

const flowers =

["🌹","🌸","🌺","🥀"];

function createFlower(){

const flower =
document.createElement("div");

flower.className="flower";

flower.innerHTML =

flowers[Math.floor(

Math.random()*flowers.length

)];

flower.style.left =

Math.random()*100+"vw";

flower.style.animationDuration =

(7+Math.random()*4)+"s";

petalsContainer.appendChild(flower);

setTimeout(()=>{

flower.remove();

},10000);

}

setInterval(createFlower,1800);

/* ==========================
SPARKLES
========================== */

const sparkleContainer =
document.getElementById("sparkleContainer");

function createSparkle(){

const sparkle =
document.createElement("div");

sparkle.className="sparkle";

sparkle.style.left=
Math.random()*100+"vw";

sparkle.style.top=
Math.random()*100+"vh";

sparkleContainer.appendChild(sparkle);

setTimeout(()=>{

sparkle.remove();

},2000);

}

setInterval(createSparkle,350);

/* ==========================
RAIN
========================== */

const rain =
document.getElementById("rain");

for(let i=0;i<120;i++){

const drop =
document.createElement("div");

drop.className="rainDrop";

drop.style.left=
Math.random()*100+"vw";

drop.style.animationDuration=

(0.6+Math.random())+"s";

drop.style.animationDelay=

Math.random()*2+"s";

rain.appendChild(drop);

}

/* ==========================
AUTO MUSIC
========================== */

document.body.addEventListener(

"click",

()=>{

if(bgMusic.paused){

bgMusic.play().catch(()=>{});

musicBtn.classList.add("active");

musicBtn.innerHTML="⏸";

}

},

{once:true}

);

/* ==========================
PAGE TRANSITION
========================== */

pages.forEach(page=>{

page.style.transition=

".5s ease";

});

/* ==========================
FINAL PAGE
========================== */

const finalButton =

document.querySelector(

'[data-next="page6"]'

);

if(finalButton){

finalButton.addEventListener(

"click",

()=>{

for(let i=0;i<30;i++){

setTimeout(createHeart,i*120);

}

}

);

}

/* ==========================
THANK YOU
========================== */

console.log("❤️ Website Ready ❤️");

console.log("Made by Waleed ❤️");

console.log("Premium Version Loaded");