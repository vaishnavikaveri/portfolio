// NAVBAR SCROLL
const navbar=document.querySelector(".navbar");

window.addEventListener("scroll",()=>{
navbar.classList.toggle("scrolled",window.scrollY>50);
});

// SMOOTH SCROLL
document.querySelectorAll(".nav-links a").forEach(link=>{
link.addEventListener("click",function(e){
e.preventDefault();

const target=document.querySelector(this.getAttribute("href"));

window.scrollTo({
top:target.offsetTop-70,
behavior:"smooth"
});
});
});

// PARTICLES
particlesJS("particles-js",{
particles:{
number:{value:60},
color:{value:"#556b2f"},
size:{value:3},
line_linked:{enable:true,color:"#556b2f"},
move:{speed:2}
}
});