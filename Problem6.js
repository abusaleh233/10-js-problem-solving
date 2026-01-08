function number(num){
    let sum = 0;
    for(let i = 0; i<num.length; i++){
        sum = sum+num[i];
    }
    return sum;
}

let num = [1, 2, 3, 4];
let result = number(num);
console.log(result);