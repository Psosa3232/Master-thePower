const mainCharacters = ["Luke","Leia","Han Solo","Chewbacca","Rey","Anakin","Obi-Wan"];

function findArrayIndex(array, text) {
  for (let i = 0; i < array.length; i++) {
    if (array[i] === text) return i;
  }
  return -1;
}

function removeItem(array, text) {
  const idx = findArrayIndex(array, text);
  if (idx !== -1) array.splice(idx, 1);
  return array;
}

console.log(findArrayIndex(mainCharacters, "Rey"));
console.log(removeItem(mainCharacters, "Han Solo"));




