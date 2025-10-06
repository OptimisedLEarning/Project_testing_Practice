
module.exports = { calci,reverseString, capitalizeFirstLetter ,ceasear,cyptshift,analyzeArray};


function capitalizeFirstLetter(string) {

    return string.charAt(0).toUpperCase() + string.slice(1);
}



//reverse string function

function reverseString(string){

    return string.split('').reverse().join('');
}

// function  for basic calculator

function calci(num1,num2,operator){

    switch(operator){

        case '+':
            return num1+num2;
            break;

        case '-':
            return num1-num2;
            break;

        case '*':
            return num1*num2;
            break;

        case '/':
            return num1/num2;
            break;

        default:
            return "Invalid operator";
    }
}





function ceasear( string,shift){
    let result = "";
    for (let i = 0; i < string.length; i++) {
        let char = string[i];
        if (char.match(/[a-z]/i)) {
            let code = string.charCodeAt(i);
            let base = (code >= 65 && code <= 90) ? 65 : 97;
            char = String.fromCharCode(((code - base + shift) % 26) + base);
        }
        result += char;
    }
    return result;

}

function cyptshift(text, shift){

    let r = '';
    for (let i = 0; i < text.length; i++) {
        let char = text[i];
        if (char === text[i].toUpperCase()) {
            r += String.fromCharCode(((char.charCodeAt(0) - 65 + shift) % 26) + 65);
            
  
        } else {
            r += String.fromCharCode(((char.charCodeAt(0) - 97 + shift) % 26) + 97);
        }
    }
    return r;

}




function analyzeArray(arr){
    let sum = 0;
    let average = 0;
    let min = 0;
    let max = 0;
    let length = 0;

for (let i = 0; i < arr.length; i++) {

    sum += arr[i];
    length++;
}

     average = sum / length;
     min = Math.min(...arr);
    max = Math.max(...arr);
     length = arr.length;

     return {
         "average": average,
         "min": min,
         "max": max,
         "length": length
     };


    }





