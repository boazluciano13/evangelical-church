// ================= MOBILE MENU =================

const menuBtn = document.querySelector(".menu-btn");
const nav = document.querySelector("nav");

if(menuBtn){
    menuBtn.addEventListener("click",()=>{
        nav.classList.toggle("active");
    });
}


// ================= DARK MODE =================

const darkBtn = document.querySelector("#darkMode");

if(darkBtn){

darkBtn.addEventListener("click",()=>{

document.body.classList.toggle("dark-mode");

});

}


// ================= SCROLL ANIMATION =================

const elements = document.querySelectorAll(".fade");


window.addEventListener("scroll",()=>{

elements.forEach((element)=>{

let position = element.getBoundingClientRect().top;

let screenHeight = window.innerHeight;


if(position < screenHeight - 100){

element.classList.add("show");

}

});

});


// ================= CURRENT YEAR FOOTER =================

const year = document.querySelector("#year");


if(year){

year.textContent = new Date().getFullYear();

}


// ================= SMOOTH SCROLL =================

document.querySelectorAll('a[href^="#"]').forEach(link=>{

link.addEventListener("click",function(e){

e.preventDefault();


document.querySelector(this.getAttribute("href"))
.scrollIntoView({

behavior:"smooth"

});


});

});
// ================= WELCOME MESSAGE =================

function showWelcome(){

alert(
"Welcome to Evangelical Church! \n\n" +
"We are happy to have you with us. " +
"Join our Sunday worship and experience God's love, faith, and fellowship."
);

}


// ================= SERMON SCRIPTURE =================

function showSermons(){

alert(
"Bible Scriptures:\n\n" +

"John 3:16\n" +
"For God so loved the world that He gave His one and only Son.\n\n" +

"Philippians 4:13\n" +
"I can do all things through Christ who strengthens me.\n\n" +

"Psalm 23:1\n" +
"The Lord is my shepherd; I shall not want."
);

}