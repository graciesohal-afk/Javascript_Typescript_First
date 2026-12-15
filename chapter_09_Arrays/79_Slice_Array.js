let array = [10, 20, 30, 40, 50]
//Slice(startingIndex,endingIndex)=>(1,4)-[20,30,40]
console.log(array.slice(1, 3)) // [20, 30]

newarray = array.slice(2, 5)
console.log(newarray)           // [30, 40, 50]

newarray = array.slice(2)
//endindex is undefined, so it slices till the end of the array
console.log(array.slice(2))    // [30, 40, 50]
newarray = array.slice(2)
console.log(newarray)           // [30, 40, 50]

newarray = array.slice(-2)
console.log(newarray)           // [40, 50]