async function loadData() {
    const RESPONSE = await fetch("https://viacep.com.br/ws/01001000/json/");
    if(RESPONSE.ok){
        console.log(RESPONSE.status);
        return false;
    }
    
}


let cep = Number(prompt("digite o seu cep:"));

console.log(await loadData(cep))

// COMO MOSTRAR AS INFORMAÇÕES NO JAVASCRIPT

let body = document.querySelector("body");


