const names = ["Peter","Steve","Tony","Natasha","Clint","Logan","Xabier","Bruce","Peggy","Jessica","Marc"];

function nameFinder(nameList, name) {
  const idx = nameList.indexOf(name);
  if (idx !== -1) {
    return { found: true, position: idx };
  }
  return { found: false };
}

console.log(nameFinder(names, "Tony"));
console.log(nameFinder(names, "Thanos")); 


// He modificado el enunciado principal debido a que la lógica requiere también recibir el nombre a buscar,
// así que la función toma dos parámetros: nameFinder(nameList, name).

