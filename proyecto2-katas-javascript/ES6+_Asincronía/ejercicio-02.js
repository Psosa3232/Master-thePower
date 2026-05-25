// 2.1 Copia de array
const pointsList = [32, 54, 21, 64, 75, 43];
const copyPoints = [...pointsList];
console.log(copyPoints);

// 2.2 Copia de objeto
const toy = { name: 'Bus laiyiar', date: '20-30-1995', color: 'multicolor' };
const copyToy = { ...toy };
console.log(copyToy);

// 2.3 Unión de arrays
const pointsList2 = [54, 87, 99, 65, 32];
const mergedPoints = [...pointsList, ...pointsList2];
console.log(mergedPoints);

// 2.4 Fusión de objetos
const toyUpdate = { lights: 'rgb', power: ['Volar like a dragon', 'MoonWalk'] };
const mergedToy = { ...toy, ...toyUpdate };
console.log(mergedToy);

// 2.5 Copia sin la posición 2 (índice 2)
const colors = ['rojo', 'azul', 'amarillo', 'verde', 'naranja'];
const newColors = [...colors.slice(0, 2), ...colors.slice(3)];
console.log(newColors); // ['rojo', 'azul', 'verde', 'naranja']
console.log(colors);    // Original intacto