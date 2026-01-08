function firstLetter(letter) {
    let words = letter.split(' ');
    let firstLetterUperCase = [];


    for (let i = 0; i < words.length; i++) {
        let word =words[i]
        let formettedWord = word[0].toUpperCase() + word.slice(1).toLowerCase();
        firstLetterUperCase.push(formettedWord);
    }

    return firstLetterUperCase.join(' ');


}

let letter = 'hello world'
let result = firstLetter(letter)
console.log(result);