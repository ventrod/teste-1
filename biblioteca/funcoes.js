import rl from 'readline-sync';
import { livros } from './baselivros.js';

export function listarLivros() {
  console.log("\nLista de livros:");
  livros.forEach(livro => {
    console.log(`${livro.id} - ${livro.titulo} (${livro.disponivel ? "Disponível" : "Indisponível"})`);
  });
}

export function emprestarLivro(id) {
  const livro = livros.find(l => l.id == id);
  if (!livro) {
    console.log("Livro não existe");
    return;
  }
  if (!livro.disponivel) {
    console.log("Livro indisponível para empréstimo");
    return;
  }
  livro.disponivel = false;
  console.log("Livro emprestado:", livro.titulo);
}

export function devolverLivro(id) {
  const livro = livros.find(l => l.id == id);
  if (!livro) {
    console.log("Livro não existe");
    return;
  }
  if (livro.disponivel) {
    console.log("Não é possível devolver livro disponível");
    return;
  }
  livro.disponivel = true;
  console.log("Livro devolvido:", livro.titulo);
}