let array = [1, 2, 5, 7, 10]
console.log(array.sort())

let fruits = ['banana', 'apple', 'mango', 'cherry']
console.log(fruits.sort())

let numbers = [1, 2, 5]
console.log(numbers.sort())

//Ascending sort
let arrNum = [30, 5, 100, 20]
console.log(arrNum.sort((a, b) => a - b))

arrNum.sort((a, b) => a - b)
//a-b -> 30-5 => +ve - swap
//b-a -> 5-30 => -ve - no swap

//Descending sort
arrNum.sort((a, b) => b - a)
console.log(arrNum.sort((a, b) => b - a))
//a = 30, b = 5 => b-a = -25 =>[30,5,100,20] no swap
//5,100 => b-a = 95 =>[30,100,5,20] +ve - swap
//5,20 => b-a = 15 =>[30,100,20,5] +ve - swap

//30,100= 100-30 => [100,30,20,5] +ve - swap
//30, 20 => b-a = -10 =>[100,30,20,5] no swap
//20,5 => b-a = -15 =>[100,30,20,5]  no swap




