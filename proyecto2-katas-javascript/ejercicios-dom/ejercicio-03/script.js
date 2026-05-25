// 3.1 Crear ul > li con los países
const countries = ['Japón', 'Nicaragua', 'Suiza', 'Australia', 'Venezuela'];
const ulCountries = document.createElement('ul');
countries.forEach(country => {
  const li = document.createElement('li');
  li.textContent = country;
  ulCountries.appendChild(li);
});
document.body.appendChild(ulCountries);

// 3.2 Eliminar el elemento con clase .fn-remove-me
document.querySelector('.fn-remove-me')?.remove();

// 3.3 Crear ul > li con los coches dentro del div con data-function="printHere"
const cars = ['Mazda 6', 'Ford fiesta', 'Audi A4', 'Toyota corola'];
const containerDiv = document.querySelector('[data-function="printHere"]');
const ulCars = document.createElement('ul');
cars.forEach(car => {
  const li = document.createElement('li');
  li.textContent = car;
  ulCars.appendChild(li);
});
containerDiv.appendChild(ulCars);

// 3.4 Crea divs con h4 e img a partir del array de objetos (Renombrado a 'elements' para evitar conflictos)
const elements = [
  {title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=1'},
  {title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=2'},
  {title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=3'},
  {title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=4'},
  {title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=5'}
];

// Usamos selectores dinámicos para los botones eliminadores en vez de un array global con índices fijos
elements.forEach(data => {
  const div = document.createElement('div');
  div.classList.add('country-container'); // Añadimos una clase para identificarlos fácilmente
  
  const h4 = document.createElement('h4');
  h4.textContent = data.title;
  
  const img = document.createElement('img');
  img.src = data.imgUrl;
  img.alt = data.title;
  
  div.appendChild(h4);
  div.appendChild(img);
  document.body.appendChild(div);
  
  // 3.6 Botón para cada div que elimina ese mismo elemento (Corregido el bug del índice)
  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = 'Eliminar este';
  deleteBtn.addEventListener('click', () => {
    div.remove();
  });
  div.appendChild(deleteBtn);
});

// 3.5 Botón que elimina el último elemento de la serie de divs
const removeLastBtn = document.createElement('button');
removeLastBtn.textContent = 'Eliminar último';
removeLastBtn.addEventListener('click', () => {
  const allCountryDivs = document.querySelectorAll('.country-container');
  if (allCountryDivs.length > 0) {
    allCountryDivs[allCountryDivs.length - 1].remove(); // Borra siempre el último real en el DOM
  }
});
document.body.appendChild(removeLastBtn);