function findFactorial(num) {
    if (num < 0) {
        return "Factorial is not defined for negative numbers";
    }

    let result = 1; 

    for (let i = 1; i <= num; i++) {
        result = result * i; 
    }

    return result;
}

let num = (5)
let result =findFactorial(num);
console.log(result);
