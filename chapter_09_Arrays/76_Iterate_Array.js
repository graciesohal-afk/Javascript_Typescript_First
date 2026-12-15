let tests = ["LoginTest", "RegisterTest", "CheckoutTest"];
//Normal for loop
for (let i = 0; i < tests.length; i++) {
    console.log(`Using Normal for loop: ${tests[i]}`);
}
//2. using for of loop
for (let test of tests) {
    console.log(`Using for of loop: ${test}`);
}
//3. using for..in loop
for (let index in tests) {
    console.log(`Using for..in loop: ${tests[index]}`);
}

//4.using forEach loop
tests.forEach((test, index) => {
    console.log(`Using forEach loop: ${test} at index ${index}`);
});
