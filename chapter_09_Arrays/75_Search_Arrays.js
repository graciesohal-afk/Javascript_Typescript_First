let arrayA = [23, 45, 67, 23, 45, 47]
//includes - true/false determines if an array contains a certain element
console.log(arrayA.includes(45));
console.log(arrayA.includes(450));

//indexOf - returns the index of the first occurrence of an element in an array or -1 if its not present
console.log(arrayA.indexOf(23));
console.log(arrayA.indexOf(230));

//lastIndexof - returns the index of the last occurrence of an element in an array or -1 if its not present
console.log(arrayA.lastIndexOf(23));//4
console.log(arrayA.lastIndexOf(230));//-1

//arrayfunction
(a, b) => a + b
console.log(arrayA.find(x => x > 40));//45

console.log(arrayA.find(y => y < 10));//undefined
//arrayA = [23, 45, 67, 23, 45, 47]
console.log(arrayA.lastIndexOf(x => x > 40));//4

console.log(arrayA.lastIndexOf(y => y < 10));//-1