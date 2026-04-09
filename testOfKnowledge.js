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
