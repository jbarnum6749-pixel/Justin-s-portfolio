/*
Name: Justin Barnum
File Name: script.js
Date: April 26, 2026
*/

// Hamburger menu function
function menu() {
    var navlinks = document.getElementById("nav-links");
    var menuicon = document.getElementById("icon");

    if (navlinks.style.display === "block") {
        navlinks.style.display = "none";
        menuicon.style.color = "#000";
    } else {
        navlinks.style.display = "block";
        menuicon.style.color = "#fff";
    }
}

// FAQ answer function
function showAnswer(questionNumber) {
    var heading = document.querySelector("#answer h2");
    var answer = document.querySelector("#answer p");

    heading.style.display = "block";

    if (questionNumber === 1) {
        answer.textContent = "I am currently building my skills in HTML, CSS, JavaScript, and responsive web design. I enjoy creating websites that are Helpful, organized, and easy to use.";
    } else if (questionNumber === 2) {
        answer.textContent = "Some of my current projects include my personal portfolio website,my photo gallery, and class projects that focus on layout, navigation, media, and accessibility.";
    } else if (questionNumber === 3) {
        answer.textContent = "My goal is to continue improving as a web developer and build websites that are both visually appealing and can easily be accessed on all devices.";
    } else if (questionNumber === 4) {
        answer.textContent = "The best way to contact me is through the contact page or by emailing me at justin.d.barnum@gmail.com.";
    }
}