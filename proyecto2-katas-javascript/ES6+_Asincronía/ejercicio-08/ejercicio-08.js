// index.js
const select = document.getElementById('character-list');
const img = document.querySelector('.character-image');

fetch('https://thronesapi.com/api/v2/Characters')
  .then(response => response.json())
  .then(characters => {
    characters.forEach(character => {
      const option = document.createElement('option');
      option.value = character.imageUrl;
      option.textContent = character.fullName;
      select.appendChild(option);
    });

    // Mostrar el primer personaje por defecto
    if (characters.length > 0) {
      img.src = characters[0].imageUrl;
      img.alt = characters[0].fullName;
    }

    select.addEventListener('change', (event) => {
      img.src = event.target.value;
      img.alt = event.target.options[event.target.selectedIndex].text;
    });
  })
  .catch(error => console.error('Error al cargar los personajes:', error));