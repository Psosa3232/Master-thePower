const aldeanos = ["Fibrilio", "Narciso", "Vacarena", "Tendo", "Nendo"];

// 4.1 - Sacar "Tendo" por su posición (índice 3)
console.log(aldeanos[3]);

// 4.2 - Añadir "Cervasio" al final
aldeanos.push("Cervasio");
// console.log(aldeanos);       --Comprobación

// 4.3 - Cambiar el primer elemento
aldeanos[0] = "Bambina";
//console.log(aldeanos);       --Comprobación

// 4.4 - Invertir el array
aldeanos.reverse();
//console.log(aldeanos);       --Comprobación

// 4.5 - Cambiar "Narciso" por "Canela"
const idxNarciso = aldeanos.indexOf("Narciso");
if (idxNarciso !== -1) aldeanos.splice(idxNarciso, 1, "Canela");
//console.log(aldeanos);        --Comprobación

// 4.6 - Imprimir el último elemento sin usar índice explícito
console.log(aldeanos[aldeanos.length - 1]);


