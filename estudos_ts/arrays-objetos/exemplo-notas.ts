//este codigo é apenas uma demostração que pedir para o Gemini criar utilizando o Antigravity fazer para ele me guiar em arrays
export {};

// 1. Array tipado de números
const notas: number[] = [8.5, 7.0, 9.2, 5.4, 10];

// 2. Array somente leitura (imutável)
const materias: readonly string[] = ["Lógica", "TypeScript", "Banco de Dados"];

// 3. Array com múltiplos tipos (Union Type)
const historico: (string | number)[] = ["Semestre 1", 8.5, "Semestre 2", 9.0];

// 4. Função que recebe um array de números e retorna outro array de números
function filtrarAprovados(listaNotas: number[], mediaMinima: number): number[] {
  return listaNotas.filter((nota) => nota >= mediaMinima);
}

const aprovados = filtrarAprovados(notas, 7);
console.log("Notas aprovadas:", aprovados);