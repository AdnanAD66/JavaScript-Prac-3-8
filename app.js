
// 1. Higher-Order Functions
// A Higher-Order Function is a function that either:

// Takes a function as a parameter
// or Returns a function



function sayHello(name) {
    return `Hello ${name}`
}


function callName(fn) {
    return fn('Adnan')
}

console.log(callName(sayHello));








function multiply(x) {
    
    return function (y) {
        return x * y
        
    }
}


let double = multiply(2)
// console.log(double(2));



// 1. Callback Function


function greet(name, callback) {
    console.log(`Hello, ${name}`);
    callback()
}

function sayBy() {
    console.log('GoodBye');
    
}

// greet('Adnan', sayBy)

setTimeout(() => {
  console.log("Executed after 2 seconds");
}, 2000);
