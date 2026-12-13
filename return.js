//return

function cuthalf(number){
    const half = number/2;
    return half;
}

console.log('---------');
const result = cuthalf(10);
console.log('The half is', result);

const result2 = cuthalf(100);
console.log('The half is', result2);

function add(num1, num2){
    const sum = num1 + num2;
    return sum;
}
add(5,3);
const result3 = add(5, 3);
console.log('The sum is', result3);


const total = add(result2, result3);
console.log('The total is', total);