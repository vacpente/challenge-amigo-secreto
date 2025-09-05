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

function sortearAmigo(){
    if(amigos.length === 0){
        document.getElementById('resultado').textContent = "No hay amigos en la lista";
        return;
    } else {
        let listaExistente = document.getElementById('resultado');
        let amigoSorteado = Math.floor(Math.random()*amigos.length);
        let ganador = amigos[amigoSorteado];
        document.getElementById('resultado').textContent = "el ganador es " + ganador;
    }
}