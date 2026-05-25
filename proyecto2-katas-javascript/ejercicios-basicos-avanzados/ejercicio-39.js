const users = [
  { name: "Alberto", favoritesSounds: { waves: { volume: 50 }, rain: { volume: 60 }, firecamp: { volume: 80 } } },
  { name: "Antonio", favoritesSounds: { waves: { volume: 30 }, shower: { volume: 55 }, train: { volume: 60 } } },
  { name: "Santiago", favoritesSounds: { shower: { volume: 50 }, train: { volume: 60 }, firecamp: { volume: 80 } } },
  { name: "Laura", favoritesSounds: { waves: { volume: 67 }, wind: { volume: 35 }, firecamp: { volume: 60 } } }
];

const soundCount = {};
for (let user of users) {
  for (let sound in user.favoritesSounds) {
    soundCount[sound] = (soundCount[sound] || 0) + 1;
  }
}
console.log(soundCount);




