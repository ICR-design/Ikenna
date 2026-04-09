//creating an object
let obj = {
    name: "Esther",
    age: 25,
    profession: "Developer"
};
console.log(obj.name);
console.log(obj["age"]);

let student = {
    name: "Ngozi Adeyemi",
    age: 21,
    department: "computer science",
    isEnrolled: true
};
//accessing values
console.log(student.name);
console.log(student["name"]);


let phone ={
    brand: "samsung",
    model: "galaxy s22",
    price: 350000
};
//add a new property
phone.color= "phantom black";
console.log(phone.color); //"phantom black"

//update an existing property
phone.price = 320000;
console.log(phone.price); //320000

//delete a property
delete phone.model;
console.log(phone.model); //undefine (it no longer exists)

console.log(phone); //{brand: "samsung", price: 320000, color: "phantom black"}

let employee = {
    name : "Tunde Balogun",
    role : "frontend developer",
    salary : 450000,
    city: "Lagos"
};
//without destructuring
let newName = employee.name;
let newRole = employee.role;

//with destructuring
const {name , role, salary} = employee;
console.log(name)
console.log(role)
console.log(salary)


let courses ={
    csc401: "data structures",
    csc402: "algorithms",
    csc403: "operating systems",
    csc404: "database systems"
}

let {csc401:csc400} = courses
console.log(csc400)


let person ={
    name: "Amina",
    opay: true,
}
console.log(person)

let {opay:palmpay, name: myName} = person
console.log(palmpay)
console.log(myName)


let profile = {name: "ada", age: 22};

//pread: copy and add new properties
let updatedProfile ={
    ...profile,
    city: "Abuja"
};
console.log(updatedProfile)

//rest: collect the remaining
const {nombre, ...rest} = {
    nombre: "Emeka",
    age: 25,
    city: "Abuja"
};

console.log(nombre)
console.log(rest)


//iriterate
const user = {
    name: "esther",
    password: "1234",
    isFemale: true,
    city: "Lagos",
    age: 25
}

console.log(Object.keys(user))
console.log(Object.values(user))
console.log(Object.entries(user))


//for in
for(let key in user){
    console.log("these are the keys: " + key)
    console.log("these are the values: " + user[key])
}
