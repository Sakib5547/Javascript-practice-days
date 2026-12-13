//argument

function multiply(num1, num2){ //num1 and num2 are parameters
    const result = num1 * num2;
    console.log('The product is', result);
}

multiply(5, 10); //5 and 10 are arguments


//-------------------------------------------------------------------

function square(num){ //num is a parameter
    const result = num * num;
    console.log('The square is', result);
}  
square(5); //5 is an argument
     //------------------------------------------------
const money = 20;
square(money);