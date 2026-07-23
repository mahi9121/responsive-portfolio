// -------------------------------
// Dark / Light Theme Toggle
// -------------------------------

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){

        themeBtn.textContent="☀️";

    }else{

        themeBtn.textContent="🌙";

    }

});

// -------------------------------
// Contact Form
// -------------------------------

const form=document.querySelector("form");

form.addEventListener("submit",function(e){

    e.preventDefault();

    alert("Thank you! Your message has been sent successfully.");

    form.reset();

});

// -------------------------------
// Smooth Scroll
// -------------------------------

const links=document.querySelectorAll("nav a");

links.forEach(link=>{

    link.addEventListener("click",function(e){

        e.preventDefault();

        const target=document.querySelector(this.getAttribute("href"));

        target.scrollIntoView({

            behavior:"smooth"

        });

    });

});

// -------------------------------
// Hero Button
// -------------------------------

const exploreBtn=document.querySelector(".hero button");

exploreBtn.addEventListener("click",()=>{

    document.querySelector("#projects").scrollIntoView({

        behavior:"smooth"

    });

});