let a = [1, 2, 3]
let b = [5, 6, 7]
//concat
console.log("using Concat method:", a.concat(b))

//spread = ... modern method
let c = ["using spread method:", ...a, ...b]
console.log(c)

//join -
let result = ["pass", "fail", "skip", "pass"]
//join using a |pass|fail|skip|pass
console.log(result.join("-"))

