const leftArrow = document.querySelector('.left-arrow') as HTMLDivElement;
const rightArrow = document.querySelector('.right-arrow') as HTMLDivElement;

const slides = document.querySelectorAll('.slide') as NodeListOf<HTMLDivElement>;

let indiceActual:number = 0 ;

function changeimage(indice:number)
{
    slides.forEach(element => {
        element.classList.remove('active')
    });

    slides[indice].classList.add('active');
}

rightArrow?.addEventListener('click', (evento:MouseEvent) => {
    indiceActual += 1;

    if(indiceActual >= slides.length )
        indiceActual = 0;
    
    changeimage(indiceActual);
})

leftArrow?.addEventListener('click' , (evento:MouseEvent) => {
    indiceActual -= 1;

    if(indiceActual < 0)
        indiceActual = slides.length - 1;

    changeimage(indiceActual);
})


const menu = document.querySelector<HTMLLabelElement>('.hamburger-icon');
const navLinks = document.querySelector<HTMLUListElement>('.nav-links');
menu?.addEventListener('click', (evento:MouseEvent) => {
    navLinks?.classList.toggle('open')
})