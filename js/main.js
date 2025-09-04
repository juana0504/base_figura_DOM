const figura=document.getElementById("figure");


//Estilos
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
    figura.style.backgroundColor="red";
}

function moveUp(){
    figura.classList.toggle("topp");
    figura.style.backgroundColor="blue";
}

function moveDown(){
    figura.classList.toggle("botton");
    figura.style.backgroundColor="#27F5F2";
}

function moveLeft(){
    figura.classList.toggle("left");
    figura.style.backgroundColor="#9827F5";
}

function moveRight(){
    figura.classList.toggle("right");
    figura.style.backgroundColor="#F5276C";
}

//Contenidos
function changeTitle(){
    const titulo=document.getElementById('mainTitle');
    const nuevoTexto=prompt("Escribe Nuevo Titulo");

    if (nuevoTexto) {
        titulo.textContent=nuevoTexto;
    }
}

function parrafo(){
    const parrafo=document.getElementById('mainParagraph');
    const NuevoParrafo=prompt("Escribe Nuevo Parrafo");

    if (NuevoParrafo) {
        parrafo.textContent=NuevoParrafo;
    }
}

function Nparrafo(){
    const Nparrafo=document.getElementById('extraParagraphs');
    const nParrafo=prompt("Escribe el Parrafo Nuevo");

    if (nParrafo) {
        Nparrafo.textContent=nParrafo;
    }
}

function eliminarP(){
    const Nuevo=document.getElementById('extraParagraphs');

    if (Nuevo.lastChild) {
        Nuevo.removeChild(Nuevo.lastChild);
    }
    else{
        alert("No Hay Parrafos Para Eliminar");
    }
}

//Atributos
function solicitar(){
    const Cfigura=document.getElementById('figure');
    const color=prompt("Escribe el Color a Cambiar");

    if (color) {
        Cfigura.textContent=color;
        Cfigura.style.backgroundColor=color;
        Cfigura.style.color="#ffff";
        Cfigura.style.justifyContent="center";
        Cfigura.style.textAlign="center";
        Cfigura.style.alignItems="center";
        Cfigura.style.display="flex"
    }
}

function Ofigura(){
    const opcion=prompt("Escribe una opcion de figura: circulo, estrella o cuadrado");
    
    switch (opcion) {
        case "circulo":
            figura.style.borderRadius="50%";
            figura.style.backgroundColor="purple";
            figura.style.clipPath="none";
        break;
        case "estrella":
            figura.style.clipPath="polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%,50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)";
            figura.style.backgroundColor="yellow";
        break;
        case "cuadrado":
            figura.style.borderRadius="0%";
            figura.style.clipPath="none";
        break;
    }
}

//Lista de Imagenes 
let imagenes=[
    "img/imagen.jpg",
    "img/imagen2.jpg",
    "img/imagen3.jpg"
]

let imagenS = 0;

const mainImage=document.getElementById('mainImage');

function siguiente(){
    imagenS++;
    if (imagenS >= imagenes.length) {
        imagenS = 0;
    }
    mainImage.src = imagenes[imagenS];
}

function atras(){
    imagenS--;

    if (imagenS < 0) {
        imagenS = imagenes.length -1;
    }
    mainImage.src=imagenes[imagenS];
}

function mostrar(){
    const mostrar=document.getElementById("mainImage");

    if (mostrar.style.display==="none") {
        mostrar.style.display="block";
    }
    else{
        mostrar.style.display="none";    
    }
}

function alt(){
    const Ntext=prompt("Escribe el nuevo texto para el atributo ALT");
   
    if (Ntext) {
        document.getElementById('mainImage').setAttribute("alt", Ntext);
    }

}

function link(){
    const enlace=prompt("Escribe el nuevo enlace para el atributo HREF");

    if (enlace) {
        document.getElementById('mainLink').setAttribute("href",enlace)
    }
}

function openlink(){
    const link=document.getElementById("mainLink");
    link.setAttribute("href","https://github.com/juana0504");
    link.setAttribute("target","_blank");
}

function elimina(){
    document.getElementById("mainLink").removeAttribute("href");
}

document.addEventListener('DOMContentLoaded', function() { 
    //Estilos//
    document.getElementById('btnCircle').addEventListener('click', circulo);
    document.getElementById('btnStar').addEventListener('click',estrella);
    document.getElementById('btnGif').addEventListener('click',gif);
    document.getElementById('btnAnim').addEventListener('click',animacion);
    document.getElementById('btnMoveUp').addEventListener('click',moveUp);
    document.getElementById('btnMoveDown').addEventListener('click',moveDown);
    document.getElementById('btnMoveLeft').addEventListener('click',moveLeft);
    document.getElementById('btnMoveRight').addEventListener('click',moveRight);

    //Contenidos//
    document.getElementById('btnChangeTitle').addEventListener('click',changeTitle);
    document.getElementById('btnChangeParagraph').addEventListener('click',parrafo);
    document.getElementById('btnAddParagraph').addEventListener('click',Nparrafo);
    document.getElementById('btnRemoveParagraph').addEventListener('click',eliminarP);

    //Atributos//
    document.getElementById('btnHexColor').addEventListener('click',solicitar);
    document.getElementById('btnChooseFigure').addEventListener('click',Ofigura);
    document.getElementById('btnChangeImageNext').addEventListener('click',siguiente);
    document.getElementById('btnChangeImagePrev').addEventListener('click',atras);
    document.getElementById('btnToggleImage').addEventListener('click',mostrar);
    document.getElementById('btnChangeAlt').addEventListener('click',alt);
    document.getElementById('btnChangeLink').addEventListener('click',link);
    document.getElementById('btnOpenLink').addEventListener('click',openlink);
    document.getElementById('btnDisableLink').addEventListener('click',elimina);

});


