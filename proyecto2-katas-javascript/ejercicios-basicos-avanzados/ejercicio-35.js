const mutants = [
  { name: "Wolverine", power: "regeneration" },
  { name: "Magneto", power: "magnetism" },
  { name: "Professor X", power: "telepathy" },
  { name: "Jean Grey", power: "telekinesis" },
  { name: "Storm", power: "weather manipulation" }
];

function findMutantByPower(mutants, power) {
  const found = mutants.filter(m => m.power === power);
  if (found.length === 0) return `No se encontró mutante con poder: ${power}`;
  if (found.length === 1) return `Encontrado: ${found[0].name}`;
  return `Encontrados ${found.length}: ${found.map(m => m.name).join(", ")}`;
}

console.log(findMutantByPower(mutants, "telepathy"));
console.log(findMutantByPower(mutants, "flight"));





