// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.

// creamos el array para almacenar los nombres 
let amigos= [];

// Funcion para agregar un amigo desde el input 
function agregarAmigo() {
    const input = document.getElementById("amigo");
    const nombre =input.value.trim(); // Quitamos los espacios al inicio y al final 
    
    // validacion del campo, que no este vacio
    
    if (nombre === "") {
        alert("Por favor, inserte un nombre.")
        return;
    }

    //añadimos el nombre a la lista
    amigos.push(nombre);
    
    //limpiar el input y devolver foco
    input.value= "";
    input.focus();
    
    //llamamos a la funcion mostrar mostrarAmigos
    mostrarAmigos();

}


function mostrarAmigos() {
    //obtenemos la lista del HTML 
    let lista =document.getElementById("listaAmigos");
    

    // limpia el contenido para evitar duplicados al actualizar
    lista.innerHTML = "" ;

    // recorremos el array "amigos" y crea un elemento para cada nombre 
    for (let i = 0; i < amigos.length; i++) {
        let li = document.createElement("li");
        li.textContent= amigos[i];
        
        //agregar nuevo elemento a la lista en el HTML
        lista.appendChild(li);        
    }
}

function sortearAmigo() {
    //validar que el array no este vacio
    if (amigos.length < 2){
        alert("se necesitan al menos dos personas para poder sortear");
        return; 
    }
    //generamos un indice aleatorio y obtenemos el nombre 
    let numeroSorteado = Math.floor(Math.random()*amigos.length);
    let amigosSorteado  = amigos[numeroSorteado];

    // Mostrar el resultado en el HTML
    let resultado = document.getElementById("resultado");
    resultado.innerHTML = amigosSorteado;

}

