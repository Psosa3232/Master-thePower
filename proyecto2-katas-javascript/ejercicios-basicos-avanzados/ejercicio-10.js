const numbers = [12, 21, 38, 5, 45, 37, 6];

function average(numberList) {
  let total = 0;
  for (let n of numberList) total += n;
  return total / numberList.length;
}

console.log(average(numbers));



