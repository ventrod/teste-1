import rl from 'readline-sync';
import { tarefas } from './basetarefa.js';
import { adicTarefa, listarTarefa, removeTarefa } from './funcoes.js';


let continuar = true;

while (continuar) {
console.log("Escolha a operacao: ");
console.log("1 - Adicionar tarefa");
console.log("2 - Listar tarefa");
console.log("3 - Remover tarefa");

const opcao = rl.question("Digite a operação desejada (1, 2 ou 3): ");

switch (opcao) {
    case "1":
      const nomeTarefa = rl.question("Digite o nome da tarefa a adicionar: ");
      adicTarefa(nomeTarefa); 
      break;

    case "2": 
      listarTarefa();
      break;

    case "3":
      const idRemover = rl.question("Digite o ID da tarefa a remover: ");
      removeTarefa(idRemover); 
      break;
}
}
