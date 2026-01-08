function maximumNumber(number){
    let max = number[0];
    for (let x = 1; x<number.length; x++){
        if(max < number[x]){
            max=number[x];
        }
    }
    return max;

}

let number = [5, 1, 9, 3]
let maxNumber = maximumNumber(number)
console.log(maxNumber)