const mixedElements = [6, 1, "Marvel", 1, "hamburguesa", "10", "Prometeo", 8, "Hola mundo"];

function averageWord(list) {
  let total = 0;
  for (let item of list) {
    if (typeof item === "number") {
      total += item;
    } else {
      total += item.length;
    }
  }
  return total / list.length;
}

console.log(averageWord(mixedElements)); 



