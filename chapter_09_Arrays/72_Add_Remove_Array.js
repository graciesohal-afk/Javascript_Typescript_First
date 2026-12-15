let array = [11, 12, 13];
//append value at the end - push
console.log("Updated length of an array:" + array.push(23, 45, 78));//6
console.log("Updated after push:", array);

//remove 1 value at the end - pop()
array.pop();
console.log("Removed element:", array.pop());
console.log("Updated array after pop:", array);

let browser = ["Chrome", "Firefox"];
browser.unshift("Edge", "Safari");
console.log("Updated length of an array:", browser.unshift("Edge", "Safari"));
console.log("Updated array after unshift:", browser);

//shift-remove the first element -return the removed element
console.log("Removed element:", browser.shift());

console.log("Updated array after shift:", browser);


