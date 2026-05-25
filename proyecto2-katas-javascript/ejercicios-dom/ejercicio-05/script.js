const albums = [
  "De Mysteriis Dom Sathanas",
  "Reign of Blood",
  "Ride the Lightning",
  "Painkiller",
  "Iron Fist",
];

// Estructura tipo página web
const main = document.createElement('main');
main.style.fontFamily = 'Arial, sans-serif';
main.style.maxWidth = '600px';
main.style.margin = '0 auto';
main.style.padding = '2rem';

const title = document.createElement('h1');
title.textContent = 'Álbumes imprescindibles';
title.style.textAlign = 'center';
main.appendChild(title);

const list = document.createElement('ul');
list.style.listStyle = 'none';
list.style.padding = '0';

albums.forEach(album => {
  const li = document.createElement('li');
  li.textContent = album;
  li.style.padding = '0.5rem 1rem';
  li.style.margin = '0.5rem 0';
  li.style.background = '#f0f0f0';
  li.style.borderRadius = '8px';
  li.style.fontWeight = 'bold';
  list.appendChild(li);
});

main.appendChild(list);
document.body.appendChild(main);