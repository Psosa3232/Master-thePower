const cartoons = [
  { name: "Bugs Bunny", debut: 1938 },
  { name: "SpongeBob SquarePants", debut: 1999 },
  { name: "Tom and Jerry", debut: 1940 },
  { name: "Mickey Mouse", debut: 1928 },
  { name: "Scooby-Doo", debut: 1969 }
];

let oldest = cartoons[0];
for (let cartoon of cartoons) {
  if (cartoon.debut < oldest.debut) oldest = cartoon;
}
console.log(oldest.name);


