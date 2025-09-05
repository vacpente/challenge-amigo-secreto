// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. 
// Aquí deberás desarrollar la lógica para resolver el problema.
let amigos = [];

function agregarAmigo(){
    let campoTexto = document.getElementById('amigo');
    let nombre = campoTexto.value.trim();

    if (nombre !== ""){
        amigos.push(nombre);
        campoTexto.value = "";
        let listaExistente = document.getElementById('listaAmigos');
        listaExistente.innerHTML = "";

        for(i = 0; i < amigos.length; i++){
            let li = document.createElement("ul");
            li.textContent = amigos[i];
            listaExistente.appendChild(li);
        }

    } else{
        alert("Por Favor, Inserte un Nombre");
    }
}