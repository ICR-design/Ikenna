//length of a string
let stringtext = "this is a class on string methods"
console.log(stringtext.length)


//to uppercase() and lowercase()
let capitalLetter = stringtext.toUpperCase()
let smallLetter = stringtext.toLowerCase()
console.log(capitalLetter)
console.log(smallLetter)


//trim()
let str = "   hello world   "
let trimedstr = str.trim()
let frontTrimedstr = str.trimStart()
let endTrimedstr = str.trimEnd()
console.log(trimedstr)
console.log(frontTrimedstr)
console.log(endTrimedstr)

let sign_up_name = " esther" //snake case
let sign_in_name = "esther"

if(sign_up_name === sign_in_name){
    console.log("welcome back, esther")
}else{
    console.log("invalid login details")
}

let signupName = " esther" //camel case
let signinName = "esther"

if((signupName.trim()) === signinName){
    console.log("welcome back, esther")
}else{
    console.log("invalid login details")
}

//indexof and includes
let userEmail = "esther@gmail.com"
let emailIndex = userEmail.indexOf("") // return data type number
console.log(emailIndex)

let emailIncludes = userEmail.includes("@") // return data type boolean
console.log(emailIncludes)

//startswith and endwiths
let userName ="techCrush esther 6"
let starts = userName.startsWith("techCrush")// return data type boolean
console.log(starts)

let ends = userName.endsWith("6")// return data type boolean
console.log(ends)


//slice and substring
let testString = "my name is esther"
let slicedString = testString.slice(0,10) //(-5)slice will start counting from the back
let substring = testString.substring(0,10) //(-5)subsring see -5 as 0 and start counting from the beginning

console.log(slicedString)
console.log(substring)

//replace() and replaceall()
let text = "esther is a techie. esther loves coding, and esther loves teaching"
let replaceText = text.replace("esther", "she")
let replaceAllText = text.replaceAll("esther", "she")
console.log(replaceText)
console.log(replaceAllText)



//classwork
//let meg = "  hello,  world  "
//let trimestr = meg.trim()
//let start = meg.startsWith("hello")
//let end = meg.endsWith("world")
//let smallLette = meg.toLowerCase()
//let emailInde = meg.indexOf("world")
//let replaceTex = meg.replace("hello", "Nigeria")
//let replaceAllTex = meg.replaceAll("l", "1")
//let slicedStrin = meg.slice(3,8)
//console.log(trimestr)
//console.log(start)
//console.log(end)
//console.log(smallLette)
//console.log(emailInde)
//console.log(replaceAllTex)
//console.log(replaceAllTex)
//console.log(slicedStrin)


//split
const sentence = "LANGUAGE: Javascript, python, java, c++"
let splitSentence = sentence.split(",") // return datatype is array
console.log(splitSentence)

const sentnce = "LANGUAGE: Javascript, python, java, c++"
console.log(sentnce.split(" "))// return datatype is array

let names="esther";
console.log(names.split(""))

const colors = "red, green, blue, yellow"
const comma = colors.split(",")
console.log(comma)
const joined = comma.join(" - ")
console.log(joined)

//to extract
const url = "/api/v1/users";
const slash = url.split("/")
console.log(slash[2])

const le = "/api/v1/users";
const les = le.split("/")
const ve = les[3]
console.log(les)
console.log(ve)
