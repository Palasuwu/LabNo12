// Problema 4: Filtrar elementos
const colores = ['rojo', 'verde', 'azul', 'amarillo', 'gris', 'blanco', 'negro'];
const eliminar = ['amarillo', 'cafe', 'blanco'];

console.log("=== PROBLEMA 4 ===");
console.log("Lista original:", colores);
console.log("Elementos a eliminar:", eliminar);

// Filtrar usando lambda
const filtrados = colores.filter(color => !eliminar.includes(color));

console.log("Lista filtrada:", filtrados);