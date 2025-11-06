// Problema 3: Transponer matriz
const X = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
];

console.log("=== PROBLEMA 3 ===");
console.log("Matriz original:");
X.forEach(fila => console.log(fila));

// Transponer usando map y lambda
const transpuesta = X[0].map((_, colIndex) => X.map(fila => fila[colIndex]));

console.log("\nMatriz transpuesta:");
transpuesta.forEach(fila => console.log(fila));