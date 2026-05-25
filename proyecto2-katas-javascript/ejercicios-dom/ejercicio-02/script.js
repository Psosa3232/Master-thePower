// 2.1 Insertar un div vacío
const emptyDiv = document.createElement('div');
document.body.appendChild(emptyDiv);

// 2.2 Insertar un div que contenga una p
const divWithP = document.createElement('div');
const pInside = document.createElement('p');
divWithP.appendChild(pInside);
document.body.appendChild(divWithP);

// 2.3 Insertar un div con 6 p usando un bucle
const sixPDiv = document.createElement('div');
for (let i = 0; i < 6; i++) {
  const p = document.createElement('p');
  sixPDiv.appendChild(p);
}
document.body.appendChild(sixPDiv);

// 2.4 Insertar una p con el texto 'Soy dinámico!'
const dynamicP = document.createElement('p');
dynamicP.textContent = 'Soy dinámico!';
document.body.appendChild(dynamicP);

// 2.5 Insertar en el h2 con clase .fn-insert-here el texto 'Wubba Lubba dub dub'
const h2 = document.querySelector('.fn-insert-here');
h2.textContent = 'Wubba Lubba dub dub';

// 2.6 Crear ul > li con los textos del array apps
const apps = ['Facebook', 'Netflix', 'Instagram', 'Snapchat', 'Twitter'];
const ul = document.createElement('ul');
apps.forEach(app => {
  const li = document.createElement('li');
  li.textContent = app;
  ul.appendChild(li);
});
document.body.appendChild(ul);

// 2.7 Eliminar todos los nodos con la clase .fn-remove-me
document.querySelectorAll('.fn-remove-me').forEach(el => el.remove());

// 2.8 Insertar una p con 'Voy en medio!' entre los dos primeros divs
const allDivs = document.querySelectorAll('body > div');
const middleP = document.createElement('p');
middleP.textContent = 'Voy en medio!';
if (allDivs.length >= 2) {
  allDivs[0].after(middleP); // Excelente uso de .after()
}

// 2.9 Insertar p con 'Voy dentro!' dentro de todos los div con clase .fn-insert-here
document.querySelectorAll('.fn-insert-here').forEach(div => {
  const insideP = document.createElement('p');
  insideP.textContent = 'Voy dentro!';
  div.appendChild(insideP);
});