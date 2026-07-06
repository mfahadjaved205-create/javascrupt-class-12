// let text = " ";
// for(let i = 0;i<5;i++){
//     text+= i+"<br>"
// }
// document.getElementById("demo").innerHTML=text;
// let text = "";
// let i = 6;
// do{
//     text+='the number is'+i+'<br>';
//     i++
// }while(i<5)
// document.getElementById("demo").innerHTML = text
// const person = ["apple","banana","orange","guava"]
// let text = "";
// for(const bun in person){
//     text+=person[bun];
// }
// document.getElementById("demo").innerHTML = text;
// const heading = "hello world"
// let text = ""
// for (let x of heading){
//    text+=heading
// }
// document.getElementById("demo").innerHTML=text;
// let number = 4.6;
// let newnum = Math.floor(number);
// console.log(newnum)
const person={
   fname:'John',
   lname:'Doe',
   age:40,
}
let {age,fname,lname,country="USA"}=person;
console.log(age+" "+fname+" "+lname+" "+country)