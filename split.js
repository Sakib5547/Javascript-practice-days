const name = "sakib.com";
if(name.includes(".com")) {
    console.log("The name contains dot com");
}

//.includes() method is used to check if a string contains a specified substring. In this case, it checks if the variable 'name' contains the substring ".com". If it does, it logs a message to the console.


const file = "document.pdf";
if(file.endsWith(".pdf")) {
    console.log("The file is a PDF document");
}

//endsWith() method is used to check if a string ends with a specified substring. In this case, it checks if the variable 'file' ends with the substring ".pdf". If it does, it logs a message to the console.

const email = "sakib@example.com";
console.log(email.slice(4));

//.slice() method is used to extract a section of a string and return it as a new string. In this case, it extracts the substring starting from index 4 of the variable 'email' and logs it to the console. The output will be "

const com = "Sadman SAkib Shuvo Omuk Tomuk"
const comSplit = com.split(' ');
console.log(comSplit);