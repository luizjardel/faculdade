export {};

interface Produto {
  readonly id: number;
  nome: string;
  preco: number;
  categoria: string;
  emPromocao?: boolean;
}

const produto1: Produto = {
  id: 1,
  nome: "Teclado",
  preco: 250,
  categoria: "Periféricos",
  emPromocao: true,
};

const produto2: Produto = {
  id: 2,
  nome: "Mouse",
  preco: 120,
  categoria: "Periféricos",
};

function exibirEtiqueta(item: Produto): string {
  return `${item.nome} - R$ ${item.preco}`;
}

console.log(exibirEtiqueta(produto1));
console.log(exibirEtiqueta(produto2)); 

interface Tarefa{
    titulo: string;
    concluida: boolean;
    prioridade: "baixa" | "media" | "alta";
}
const tarefas: Tarefa[] = [
{ titulo: "Estudar TypeScript", concluida: true, prioridade: "alta" },
  { titulo: "Revisar exercícios de Java", concluida: false, prioridade: "media" },
  { titulo: "Fazer café", concluida: false, prioridade: "baixa" },
];
function listarPendentes(lista: Tarefa[]): Tarefa[]{
    return lista.filter((tarefa) => tarefa.concluida === false)
}
console.log("Pendentes:", listarPendentes(tarefas));