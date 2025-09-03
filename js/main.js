const figura=document.getElementById("figure");

function circulo(){
    figura.style.borderRadius="50%";
    figura.style.backgroundColor="purple";
}

function estrella(){
    figura.style.clipPath="polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%,50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)";
    figura.style.backgroundColor="yellow";
}

function gif(){
    figura.style.backgroundImage="url('img/gif.gif')";
    figura.style.backgroundPosition="center";
    figura.style.backgroundSize="cover";
}

function animacion(){
    figura.classList.add("giro");
}

function moveUp(){
    figura.classList.toggle("topp");
}

function moveDown(){
    figura.classList.toggle("botton");
}

document.addEventListener('DOMContentLoaded', function() { 
    document.getElementById('btnCircle').addEventListener('click', circulo);
    document.getElementById('btnStar').addEventListener('click',estrella);
    document.getElementById('btnGif').addEventListener('click',gif);
    document.getElementById('btnAnim').addEventListener('click',animacion);
    document.getElementById('btnMoveUp').addEventListener('click',moveUp);
    document.getElementById('btnMoveDown').addEventListener('click',moveDown);
});


