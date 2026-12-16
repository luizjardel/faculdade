export {};

const precos: number[] = [29.9, 150, 45.5, 10];

function somarCarrinho(valores: number[]): number {
  let total = 0;
  for (const preco of valores) {
    total += preco;
  }
  return total;
}
console.log("Total do carrinho:", somarCarrinho(precos));

const dadosBrutos: (string | number)[] = ["erro", 404, "sucesso", 200, "timeout", 504];

function extrairCodigos(lista: (string | number)[]): number[] {
  return lista.filter((item): item is number => typeof item === "number");
}
console.log("Códigos extraídos:", extrairCodigos(dadosBrutos));

const filaAtendimento: readonly string[] = ["Ana", "Bruno", "Carla"];

function adicionarNaFila(filaAtual: readonly string[], novoCliente: string): string[] {
  return [...filaAtual, novoCliente];
}

const novaFila = adicionarNaFila(filaAtendimento, "Diego");
console.log("Fila original:", filaAtendimento);
console.log("Nova fila:", novaFila);
