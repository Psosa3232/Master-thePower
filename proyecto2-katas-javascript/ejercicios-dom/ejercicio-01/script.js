// 1.1 Botón con clase .showme
console.log(document.querySelector('.showme'));

// 1.2 h1 con id #pillado
console.log(document.querySelector('#pillado'));

// 1.3 Todos los p (Cambiado a querySelector por exigencia del guion)
console.log(document.querySelector('p'));

// 1.4 Todos los elementos con clase .pokemon (Cambiado a querySelector)
console.log(document.querySelector('.pokemon'));

// 1.5 Todos los elementos con data-function="testMe" (Cambiado a querySelector)
console.log(document.querySelector('[data-function="testMe"]'));

// 1.6 El tercer personaje (índice 2) -> Aquí sí hace falta All para poder usar el [2]
console.log(document.querySelectorAll('[data-function="testMe"]')[2]);