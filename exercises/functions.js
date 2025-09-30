console.log(" ");
console.log("6. Funciones");
console.log("===========================");

// a. Crear una función suma que reciba dos valores numéricos y retorne el resultado. Ejecutar
// la función y guardar el resultado en una variable, mostrando el valor de dicha variable 
// en la consola del navegador.
function suma(a, b) {
    return a + b;
}
console.log("a. Función suma 5 + 9: ", suma(5, 9));

// b. A la función suma anterior, agregarle una validación para controlar si alguno de los
// parámetros no es un número, mostrar una alerta aclarando que uno de los parámetros tiene
// error y retornar el valor NaN como resultado.
function suma2(a, b) {
    if (isNaN(a) || isNaN(b)) {
        console.log("Uno de los parámetros tiene error");
        return NaN;
    } else {
        return a + b;
    }
}
console.log("b. Función suma 5 + Pepe: ", suma2(5, "Pepe"));

// c. Crear una función validate integer que reciba un número como parámetro y devuelva
// verdadero si es un número entero.
function validateInteger(a) {
    if (Number.isInteger(a)) {
        return true;
    }
    return false;
}
console.log("c. Función validate integer ASD: ", validateInteger("ASD"));

// d. A la función suma del ejercicio 6b) agregarle una llamada que valide que los números 
// sean enteros. En caso que haya decimales mostrar un alerta con el error y retorna el número
// convertido a entero (redondeado).
function suma3(a, b) {
    if (isNaN(a) || isNaN(b)) {
        console.log("Uno de los parámetros tiene error");
        return NaN;
    } else {
        if (!Number.isInteger(a)) {
            console.log("El primer parámetro no es un entero, se redondeará.");
            a = Math.round(a);
        }
        if (!Number.isInteger(b)) {
            console.log("El segundo parámetro no es un entero, se redondeará.");
            b = Math.round(b);
        }
        return a + b;
    }
}
console.log("d. Función suma 5.3 + 9.2: ", suma3(5.3, 9.2));

// e. Convertir la validación del ejercicio 6d) en una función separada y llamarla dentro de
// la función suma probando que todo siga funcionando igual.
function validateAndRoundInteger(num) {
    if (!Number.isInteger(num)) {
        console.log("El parámetro no es un entero, se redondeará.");
        return Math.round(num);
    }
    return num;
}

function suma4(a, b) {
    if (isNaN(a) || isNaN(b)) {
        console.log("Uno de los parámetros tiene error");
        return NaN;
    } else {
        a = validateAndRoundInteger(a);
        b = validateAndRoundInteger(b);
        return a + b;
    }
}
console.log("e. Función suma (con validación separada) 5.3 + 9.2: ", suma4(5.3, 9.2));
