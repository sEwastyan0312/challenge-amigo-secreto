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
    
    //Mostramos el nombre en la lista
    const lista = document.getElementById("listaAmigos");
    const li = document.createElement("li");
    li.textContent = nombre;
    lista.appendChild(li);

    //limpiar el input y devolver foco
    input.value= "";
    input.focus();

}

