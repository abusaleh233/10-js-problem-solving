function Duplicates(number){
    let uniqNumber = [];
    for(let i = 0; i<number.length; i++){
        if(!uniqNumber.includes(number[i])){
            uniqNumber.push(number[i])
        }
    }
    return uniqNumber;
}

let number = [1, 2, 2, 3, 4, 4]
let result = Duplicates(number);
console.log(result);