// Ejercicio 1
let numero = [];
numero[0] = [];
numero[1] = [];

numero[0][0] = 100;
numero[0][1] = 90;
numero[0][2] = 123;
numero[1][0] = 87;
numero[1][1] = 10;
numero[1][2] = 5;

for (let fila = 0; fila < numero.length; fila++) {
    for (let columna = 0; columna < numero[fila].length; columna++) {
        console.log("Elemento[" + fila + "][" + columna + "] = " + numero[fila][columna]);
    }
}


// Ejercicio 2

let notas = [
    [8, 7, 9],
    [6, 10, 8],
    [9, 9, 10]
];

for (let i = 0; i < notas.length; i++) {
    for (let j = 0; j < notas[i].length; j++) {
        console.log("Estudiante " + (i + 1) + " evaluacion " + (j + 1) + ": " + notas[i][j]);
    }
}

for (let i = 0; i < notas.length; i++) {
    let suma = 0;
    for (let j = 0; j < notas[i].length; j++) {
        suma = suma + notas[i][j];
    }
    let promedio = suma / notas[i].length;
    console.log("promedio estudiante " + (i + 1) + ": " + promedio);
}

let notaMayor = notas[0][0];
for (let i = 0; i < notas.length; i++) {
    for (let j = 0; j < notas[i].length; j++) {
        if (notas[i][j] > notaMayor) {
            notaMayor = notas[i][j]
        }
    }
}
console.log("la nota mayor es: " + notaMayor);


// Ejercicio 3

let matriz = [
    [2, 4, 6],
    [1, 3, 5],
    [7, 8, 9]
];

for (let i = 0; i < matriz.length; i++) {
    let sumaFila = 0;
    for (let j = 0; j < matriz[i].length; j++) {
        sumaFila = sumaFila + matriz[i][j];
    }
    console.log("suma fila " + (i + 1) + ": " + sumaFila);
}

let sumaTotal = 0;
for (let i = 0; i < matriz.length; i++) {
    for (let j = 0; j < matriz[i].length; j++) {
        sumaTotal = sumaTotal + matriz[i][j];
    }
}
console.log("suma total: " + sumaTotal);

let sumaColumna = 0;
for (let i = 0; i < matriz.length; i++){
    sumaColumna = sumaColumna + matriz[i][0];
}
console.log("suma de la primera columna: " + sumaColumna);


// Ejercicio 4

let tablero = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
];

for (let i = 0; i < tablero.length; i++) {
    for (let j = 0; j < tablero[i].length; j++) {
        console.log("tablero[" + i + "][" + j + "] = " + tablero[i][j]);
    }
}

let diagonal1 = 0;
for (let i = 0; i < tablero.length; i++) {
    diagonal1 = diagonal1 + tablero[i][i];
}
console.log("diagonal principal 1+5+9 = " + diagonal1);

let diagonal2 = 0;
for(let i = 0; i < tablero.length; i++) {
    diagonal2 = diagonal2 + tablero[i][tablero.length - 1 - i];
}
console.log("diagonal secundaria 3+5+7 = " + diagonal2);

console.log("filas: " + tablero.length);
console.log("columnas: " + tablero[0].length);