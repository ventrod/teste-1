import readline from 'readline';
import { somar, subtrair, multiplicar, dividir } from './funcaoe1.js';


const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log("Escolha a operação: ");
console.log("1 - Somar");
console.log("2 - Subtrair");
console.log("3 - Multiplicar");
console.log("4 - Dividir");

rl.question("Digite a operação desejada: ", (opcao) => {
    rl.question("Digite os numeros separados por espaço: ", (resposta) => {
    const numeros = resposta.split(" ").map(Number);
    let resultado;

    switch(opcao){
    case "1": 
        resultado = somar(...numeros);
        break;
    case "2":
        resultado = subtrair(...numeros);
        break;
    case "3":
        resultado = multiplicar(...numeros);
        break;
    case"4":
    if (numeros.slice(1).includes(0)) {
          console.log("Não é possível dividir por zero");
    rl.close();
    return;
 }
        resultado = dividir(...numeros);
        break;
    rl.close();
    return;
    }

console.log("O resultado é: ", resultado);
rl.close();
})
})