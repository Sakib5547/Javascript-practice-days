//Use object.keys()
//Use object.values()

const person = {
    gender: 'Male',
    age: 21,
    name: 'Sadman',
    height: 5.11,
    isUseglass: true
}

delete person.isUseglass;
//delete var-name.propertyName

const keys = Object.keys(person);
console.log(keys);

const values = Object.values(person);
console.log(values);