import rl from 'readline-sync';
import { livros } from './baselivros.js';
import { listarLivros, emprestarLivro, devolverLivro } from './funcoes.js';

let continuar = true;

while (continuar) {
console.log("Escolha a operacao: ");
console.log("1 - Listar Livros");
console.log("2 - Emprestar Livro");
console.log("3 - Devolver Livro");

const opcao = rl.question("Digite a operação desejada (1, 2 ou 3): ");

switch (opcao) {
  case "1":
    listarLivros();
    break;

  case "2":
   const idEmprestar = rl.question("Digite o ID do livro a emprestar: ");
  emprestarLivro(idEmprestar);
    break;

  case "3":
   const idDevolver = rl.question("Digite o ID do livro a devolver: ");
   devolverLivro(idDevolver);
    break;

  default:
    console.log("Opção inválida!");
    break;
    }
}
