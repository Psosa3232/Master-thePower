const movies = [
  { title: "Bracula: Condemor II", duration: 192, categories: ["comedia","aventura"] },
  { title: "Spider-Man: No Way Home", duration: 122, categories: ["aventura","acción"] },
  { title: "The Voices", duration: 223, categories: ["comedia","thriller"] },
  { title: "Shrek", duration: 111, categories: ["comedia","aventura","animación"] }
];

const categorias = [];
for (let movie of movies) {
  for (let cat of movie.categories) {
    if (!categorias.includes(cat)) categorias.push(cat);
  }
}
console.log(categorias);

