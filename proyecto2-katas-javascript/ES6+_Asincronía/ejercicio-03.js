// 3.1 Extraer nombres
const users = [
  { id: 1, name: 'Abel' },
  { id: 2, name: 'Julia' },
  { id: 3, name: 'Pedro' },
  { id: 4, name: 'Amanda' }
];
const names = users.map(user => user.name);
console.log(names);

// 3.2 Cambiar nombre si empieza por 'A'
const modifiedNames = users.map(user => 
  user.name.startsWith('A') ? 'Anacleto' : user.name
);
console.log(modifiedNames);

// 3.3 Añadir ' (Visitado)' si isVisited es true
const cities = [
  { isVisited: true, name: 'Tokyo' },
  { isVisited: false, name: 'Madagascar' },
  { isVisited: true, name: 'Amsterdam' },
  { isVisited: false, name: 'Seul' }
];
const visitedCities = cities.map(city => 
  city.isVisited ? `${city.name} (Visitado)` : city.name
);
console.log(visitedCities);