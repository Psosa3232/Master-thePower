// index.js
const img = document.querySelector('.random-image');

function getRandomPokemonId() {
  return Math.floor(Math.random() * 151) + 1; // 1 al 151
}

const pokemonId = getRandomPokemonId();
fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonId}`)
  .then(response => response.json())
  .then(data => {
    // Podemos elegir cualquier imagen. Usamos la oficial de front_default
    const imageUrl = data.sprites.other['official-artwork'].front_default || data.sprites.front_default;
    img.src = imageUrl;
    img.alt = `Pokémon #${pokemonId} - ${data.name}`;
  })
  .catch(error => console.error('Error al cargar el Pokémon:', error));