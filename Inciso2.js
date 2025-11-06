// Lista original de diccionarios
let lista_original = [
    {make: 'Nokia', model: 216, color: 'Black'},
    {make: 'Mi Max', model: 2, color: 'Gold'},
    {make: 'Samsung', model: 7, color: 'Blue'}
];

// Clave para ordenar
let key = 'model';

// Ordenar usando una función lambda (arrow function)
let lista_ordenada = lista_original.sort((a, b) => a[key] - b[key]);

// Mostrar resultado
console.log("Lista ordenada por 'model':");
console.log(lista_ordenada); 