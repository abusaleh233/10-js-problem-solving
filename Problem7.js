function evenNumbers(num) {
    let newNumber = [];
    for (let i = 0; i < num.length; i++) {
        if (num[i] % 2 == 0) {
            newNumber.push(num[i])
        }
    }
    return newNumber;
}

let num = [1, 2, 3, 4, 5, 6]
let result = evenNumbers(num);
console.log(result);