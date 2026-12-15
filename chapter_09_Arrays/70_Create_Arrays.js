let a = [1, 2, 3, 4];
console.log(a.length);
//way 2 - using array constructor
//array constructor - single number- size of array
let b = new Array(3);
console.log(b.length)
b[0] = 12;
b[1] = 23;
b[2] = 89;
console.log(b[0]);
//array constructor - multiple numbers- values of array
let c = new Array(12, 45, 67);
console.log(c[0]);
//array constructor - single value other than a number- value of array
let d = new Array("King");
console.log(d[0]);

//way 3 -using of
let ofvalues = Array.of(12, 45, 78);
console.log("Using Array of:" + ofvalues[0]);
console.log("Index 0 value", ofvalues[0]);
console.log("Index 0 value" + ofvalues[0]);
console.log(`Index 0 value: ${ofvalues[0]}`);

//way 4 -take a string -crating an array of characters
let str = "Hello";
let strArray = Array.from(str);
console.log("Using Array from:" + strArray[0]);
