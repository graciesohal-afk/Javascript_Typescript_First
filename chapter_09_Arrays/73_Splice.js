let array = [10, 20, 30];
console.log('Array before splice:', array);
//splice(startIndex, deleteCount, ...itemToAdd)


console.log("Removed Elements:", array.splice(1, 2));//20,30
console.log('Array after splice:', array);

array.splice(1, 2, 45, 56)
console.log(`${array}`);