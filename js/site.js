"use strict";
const leftArrow = document.querySelector('.left-arrow');
const rightArrow = document.querySelector('.right-arrow');
const slides = document.querySelectorAll('.slide');
let indiceActual = 0;
function changeimage(indice) {
    slides.forEach(element => {
        element.classList.remove('active');
    });
    slides[indice].classList.add('active');
}
rightArrow?.addEventListener('click', (evento) => {
    indiceActual += 1;
    if (indiceActual >= slides.length)
        indiceActual = 0;
    changeimage(indiceActual);
});
leftArrow?.addEventListener('click', (evento) => {
    indiceActual -= 1;
    if (indiceActual < 0)
        indiceActual = slides.length - 1;
    changeimage(indiceActual);
});
const menu = document.querySelector('.hamburger-icon');
const navLinks = document.querySelector('.nav-links');
menu?.addEventListener('click', (evento) => {
    navLinks?.classList.toggle('open');
});
