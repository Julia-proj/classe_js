// NUMEROS 
const a = 10;
const b = 5;

console.log(a + b);
console.log(a - b);
console.log(a * b);
console.log(a / b);

// TEXTO 
const palabra1 = "Hola";
const palabra2 = " ";
const palabra3 = "mundo";

const frase = palabra1 + palabra2 + palabra3;
console.log(frase);

//  ARRAY 
const animales = ["perro", "gato", "loro"];

const addbtn=document.getElementById("addlast");
addbtn.addEventListener("click", () => {
    animales.push("pato")
    console.log(animales);
});

animales.push("pato");
console.log(animales);

animales.pop();
console.log(animales);

animales.unshift("conejo");
console.log(animales);

animales.shift();
console.log(animales);

animales.sort();
console.log(animales);

animales.reverse();
console.log(animales);
