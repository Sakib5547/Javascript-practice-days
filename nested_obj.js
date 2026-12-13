const college = {
    Name : 'ABC College',
    Address : 'XYZ Street',
    City : 'New York',
    State : 'NY',
    ZipCode : '10001',
    students: '800',
    Events: ['Independence Day', 'Republic Day', 'Annual Day'],
    faculty: {
        numberOfFaculty: 50,
        principal : {
            Name: 'John Doe',
            Subject: 'Mathematics',
            Experience: '10 years'}
        }
}

console.log(college.students);
console.log(college['students']);

college.Events[1] = 'Eid-Ul-Adha';
console.log(college.Events);