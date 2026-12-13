function khanfy(name){
    const fullname = (name+' '+'Khan');
    return fullname;
}

const Salman = khanfy('Salman');
//console.log(Salman);

function fullname(firstname, lastname){
    const name = (firstname+' '+lastname);
    return name;
}

const sallu = fullname('Salman', 'Khan');
//console.log(sallu);


function doubleorhalf(price, isDouble){
    const askingprice = price * 2;
    return askingprice;
}