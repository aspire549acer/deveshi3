/* ===========================================
Our Little Universe
Abhishek ❤️ Deveshi
=========================================== */

window.addEventListener("load", () => {

    setTimeout(() => {

        document.getElementById("loader").style.opacity = "0";

        setTimeout(() => {

            document.getElementById("loader").style.display = "none";

        },700);

    },1800);

});


/* ===========================================
Reveal Animation
=========================================== */

const observer = new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

},{
threshold:.15
});

document.querySelectorAll(".memory,.paper,.gallery img,#final").forEach(el=>{

observer.observe(el);

});


/* ===========================================
Smooth Navigation
=========================================== */

document.querySelectorAll("a").forEach(anchor=>{

anchor.addEventListener("click",function(e){

if(this.hash!==""){

e.preventDefault();

document.querySelector(this.hash).scrollIntoView({

behavior:"smooth"

});

}

});

});


/* ===========================================
Gallery Popup
=========================================== */

const images=document.querySelectorAll(".gallery img");

const popup=document.createElement("div");

popup.id="popup";

popup.innerHTML="<img>";

document.body.appendChild(popup);

popup.style.cssText=`

position:fixed;
top:0;
left:0;
width:100%;
height:100%;
background:rgba(0,0,0,.92);
display:none;
justify-content:center;
align-items:center;
z-index:99999;
cursor:pointer;

`;

popup.querySelector("img").style.cssText=`

max-width:90%;
max-height:90%;
border-radius:20px;
box-shadow:0 20px 60px rgba(0,0,0,.5);

`;

images.forEach(img=>{

img.onclick=()=>{

popup.style.display="flex";

popup.querySelector("img").src=img.src;

};

});

popup.onclick=()=>{

popup.style.display="none";

};


/* ===========================================
Typing Effect
=========================================== */

const hero=document.querySelector(".heroContent p");

const text=hero.innerHTML;

hero.innerHTML="";

let i=0;

function typing(){

if(i<text.length){

hero.innerHTML+=text.charAt(i);

i++;

setTimeout(typing,25);

}

}

typing();


/* ===========================================
Heart Surprise
=========================================== */

const finalButton=document.querySelector("#final button");

finalButton.onclick=()=>{

alert("❤️\n\nI don't know where tomorrow takes us...\n\nBut I'd love to make one more beautiful memory with you.\n\n— Abhishek");

};


/* ===========================================
Floating Hearts
=========================================== */

setInterval(()=>{

const heart=document.createElement("div");

heart.innerHTML="❤️";

heart.style.position="fixed";

heart.style.left=Math.random()*100+"vw";

heart.style.bottom="-40px";

heart.style.fontSize=(18+Math.random()*18)+"px";

heart.style.opacity=.7;

heart.style.pointerEvents="none";

heart.style.transition="8s linear";

document.body.appendChild(heart);

setTimeout(()=>{

heart.style.bottom="110vh";

heart.style.opacity=0;

},50);

setTimeout(()=>{

heart.remove();

},8000);

},3000);


/* ===========================================
Secret Message
=========================================== */

let taps=0;

document.querySelector(".logo").addEventListener("click",()=>{

taps++;

if(taps===7){

alert("✨ Secret Found ✨\n\nThank you for becoming one of my favourite chapters. ❤️");

taps=0;

}

});


/* ===========================================
Footer
=========================================== */

const footer=document.createElement("footer");

footer.innerHTML="Made with ❤️ by Abhishek";

document.body.appendChild(footer);