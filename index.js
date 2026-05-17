// MOBILE MENU

function toggleMenu(){

  document
  .querySelector(".nav-links")
  .classList
  .toggle("show");

}


// TYPING ANIMATION

var typed = new Typed('#typing', {

  strings: [

    'Full Stack devoloper',

    'Creative Coder',

    'Mern Devoloper',

    'Web Designing With Ui Ux',

    ' Python, Java, and C++'
  ],

  typeSpeed:60,

  backSpeed:40,

  loop:true

});


// AOS ANIMATION

AOS.init({

  duration:1000,

  once:true

});


// CURSOR GLOW EFFECT

const glow =
document.querySelector(".cursor-glow");

document.addEventListener("mousemove",(e)=>{

  glow.style.left =
  e.clientX + "px";

  glow.style.top =
  e.clientY + "px";

});


// LOADER

window.addEventListener("load",()=>{

  setTimeout(()=>{

    document
    .getElementById("loader")
    .style.display = "none";

  },1500);

});


// PARTICLES

particlesJS("particles-js", {

  particles: {

    number: {

      value:80

    },

    size: {

      value:3

    },

    move: {

      speed:2

    },

    line_linked: {

      enable:true

    }

  }

});


// DARK / LIGHT MODE

const toggleBtn =
document.getElementById("theme-toggle");

toggleBtn.onclick = ()=>{

  document.body.classList.toggle("light-mode");

};


// ACTIVE NAV LINK

const sections =
document.querySelectorAll("section");

const navLinks =
document.querySelectorAll(".nav-links a");

window.addEventListener("scroll",()=>{

  let current = "";

  sections.forEach(section=>{

    const sectionTop =
    section.offsetTop;

    if(pageYOffset >= sectionTop - 200){

      current =
      section.getAttribute("id");

    }

  });

  navLinks.forEach(link=>{

    link.classList.remove("active");

    if(
      link.getAttribute("href")
      .includes(current)
    ){

      link.classList.add("active");

    }

  });

});


// SMOOTH SCROLL

document
.querySelectorAll('a[href^="#"]')
.forEach(anchor=>{

  anchor.addEventListener("click",function(e){

    e.preventDefault();

    document
    .querySelector(
      this.getAttribute("href")
    )

    .scrollIntoView({

      behavior:"smooth"

    });

  });

});


// 3D TILT EFFECT

const cards =
document.querySelectorAll(".project-card");

cards.forEach(card=>{

  card.addEventListener("mousemove",(e)=>{

    const rect =
    card.getBoundingClientRect();

    const x =
    e.clientX - rect.left;

    const y =
    e.clientY - rect.top;

    const centerX =
    rect.width / 2;

    const centerY =
    rect.height / 2;

    const rotateX =
    ((y - centerY) / 20);

    const rotateY =
    ((centerX - x) / 20);

    card.style.transform =

    `
    rotateX(${rotateX}deg)
    rotateY(${rotateY}deg)
    scale(1.03)
    `;

  });

  card.addEventListener("mouseleave",()=>{

    card.style.transform =

    `
    rotateX(0deg)
    rotateY(0deg)
    scale(1)
    `;

  });

});