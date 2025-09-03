const figura=document.getElementById("figure");

function circulo(){
    figura.style.borderRadius="50%";
    figura.style.backgroundColor="purple";
}




document.addEventListener('DOMContentLoaded', function() { 
  document.getElementById('btnCircle').addEventListener('click', circulo);
    document.getElementById('btnStar').addEventListener('click',estrella);

});


