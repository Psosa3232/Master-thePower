const actors = [
  { name: "Leonardo DiCaprio", born: 1974 },
  { name: "Tom Hanks", born: 1956 },
  { name: "Meryl Streep", born: 1949 },
  { name: "Scarlett Johansson", born: 1984 },
  { name: "Jennifer Lawrence", born: 1990 }
];

function calculateActorsAges(actors) {
  const currentYear = new Date().getFullYear();
  const result = [];
  for (let actor of actors) {
    result.push({ name: actor.name, age: currentYear - actor.born });
  }
  return result;
}

console.log(calculateActorsAges(actors));




