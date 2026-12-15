let result = ["pass", "fail"]
console.log(Array.isArray(result))

let result1 = ["hello"]
console.log(Array.isArray(result1))

//Every
let array = [50, 90, 100]
console.log("is every value greater than 70?", array.every((value) => value > 70))

//Some
let array2 = [60, 70, 80]
console.log("is any value greater than 70?", array2.some((value) => value > 70))


let result2 = [200, 201, 204].every((statusCode) => statusCode >= 200 && statusCode < 300) // 200-299

console.log("Result of api is success everytime??:", result2)





