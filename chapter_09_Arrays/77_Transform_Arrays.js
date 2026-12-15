let score = [45, 85, 91, 60, 73]
//map
//grade: Pass / Fail - score > 70
console.log(score)


let gradedarrays = score.map(score => score > 70 ? 'Pass' : 'Fail')
console.log(gradedarrays)

//filter - filters the value based on the scores
let passedScores = score.filter(score => score > 70)
console.log(`Passed scores are:${passedScores}`)

//reduce - accumulates value,single value -sum of all the values of an array
let totalSum = score.reduce((a, b) => a + b, 0)
/*
a=45, b= 85 => a+b=130
a=130, b=91 => a+b=221
a=221, b=60 => a+b=281
a=281, b=73 => a+b=354
*/
console.log(`Total sum of scores is: ${totalSum}`)

let totalSumWithInitial = score.reduce((a, b) => a + b, 5)
/*
a=5, b=45 => a+b=50
a=50, b= 85 => a+b=135
a=135, b=91 => a+b=226
a=226, b=60 => a+b=286
a=286, b=73 => a+b=359
*/
console.log(`Total sum of scores with initial value is: ${totalSumWithInitial}`)
