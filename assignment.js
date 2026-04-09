//substring and slice method work1
const str = "Nigeria is awesome";

//etract "Nigeria" using substring()
const ext = str.substring(0,7);
console.log(ext);
//extract "awesome" using slice()
const extract = str.slice(11);
console.log(extract);
//get "is" using slice()
const get = str.slice(8,10);
console.log(get);


//split method work2
const names = "John, Jane, Doe";

//split with comma
const spl = names.split(",");
console.log(spl);
//join with space
const joined = spl.join(" ");
console.log(joined);

//path
const path = "/user/home/docs";

//split by /
const by = path.split("/");
console.log(by);
//get home using split and index
const home = path.split("/");
console.log(home[2]);


//mix. work3
const email = "user@example.com";

//getting username
const username = email.split("@");
console.log(username[0]);
//check if it endsWith .com
const end = email.endsWith(".com");
console.log(end);
//replace @ with AT
const rep = email.replace("@" , "AT");
console.log(rep);