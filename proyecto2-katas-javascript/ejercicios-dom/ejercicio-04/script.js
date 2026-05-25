// 4.1 Añadir botón con id btnToClick y evento click
const btn = document.createElement('button');
btn.id = 'btnToClick';
btn.textContent = 'Haz clic';
btn.addEventListener('click', (event) => {
  console.log(event);
});
document.body.appendChild(btn);

// 4.2 Evento 'focus' en el input con clase "focus"
const focusInput = document.querySelector('.focus');
focusInput.addEventListener('focus', (event) => {
  console.log(event.target.value);
});

// 4.3 Evento 'input' en el input con clase "value"
const valueInput = document.querySelector('.value');
valueInput.addEventListener('input', (event) => {
  console.log(event.target.value);
});