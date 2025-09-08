import rl from 'readline-sync';
import { tarefas } from './basetarefa.js';


export function adicTarefa(nome) {
  const novaTarefa = {
    id: tarefas.length + 1,   
    nome: nome,
    concluida: false
  };

  tarefas.push(novaTarefa);
  console.log(`Tarefa adicionada: ${novaTarefa.nome}`);
}

export function listarTarefa() {
  if (tarefas.length === 0) {
    console.log("Nenhuma tarefa cadastrada.");
    return;
  }

  console.log("\nLista de Tarefas:");
  tarefas.forEach((tarefa) => {
    console.log(`${tarefa.id} - ${tarefa.nome} [Concluída: ${tarefa.concluida ? "Sim" : "Não"}]`);
  });
}

export function removeTarefa(id) {
  const index = tarefas.findIndex((t) => t.id == id);

  if (index === -1) {
    console.log("⚠️ Tarefa não encontrada!");
    return;
  }

  const removida = tarefas.splice(index, 1)[0];

  tarefas.forEach((tarefa, i) => {
    tarefa.id = i + 1;
  });

  console.log(`Tarefa removida: ${removida.nome}`);
}