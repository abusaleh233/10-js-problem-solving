function Palindrome(str){
    let reverse = str.split("").reverse().join("");
    
    if(str === reverse){
      return  true
    }else{
       return false
    }
     
}

console.log(Palindrome("madam"));
console.log(Palindrome("hello"))