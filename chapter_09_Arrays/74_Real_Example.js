let browser = ["Chrome", "Firefox", "Edge", "Safari"];
console.log("Length:", browser.length);
// Remove one element from the end of the array

browser.splice(browser.length - 1, 1);

or
console.log("Removed the end element:", browser.pop());
// add  element at the end - push
//remove last element - pop
//add element at the beginning - unshift
// Remove first element - shift
//replace, update value of an element - splice
