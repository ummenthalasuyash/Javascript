// console.log("im starting");

// let user={
//     name:"Suyash",
//     age:18
// }
// console.log( typeof user.age);

// let f="suaysh"
// let s="umm"
// console.log(f,s);
// let b = 10;
// b=String(b);
// console.log(typeof(b));
// let a = false;
// a=String(a);
// console.log(typeof(a));
// console.log(a);
let a= 45;
let b =62;
console.log(Math.abs(-4.5687));
// Use Math. for different fuction and explore them as much as possible 
console.log(Math.log10(100));
console.log(Math.floor(Math.random()*10));

//Math.floor(Math.random()*(max-min+1)+min)
// can be used to generate random number btwn certain digits


//Strings
const day = 18;
const str = `My test is on ${day}`;
console.log(str);
const larp =`abc`;
 
//Dates
let now= new Date();
console.log(now);
console.log(now.toString());
//epoch
// epoch->date
let epoch = Date.now();
console.log(epoch);
let date = new Date(epoch);

console.log(date);
//date->epoch
let Dates = new Date();
console.log(Dates);
let epochs = Dates.getTime();

console.log(epochs);

//Arrays
//arrays are mutable
let arr=[10,20,30,"Rohit",true];
console.log(arr);
// since u already know push n pop
// insterting and deletling at first element 
arr.unshift(100);
console.log(arr);
arr.shift();
console.log(arr);
// traversing but not using loops and increemnets
for(let num of arr){
    console.log(num);
}
//splice is trimming
const arr1=[10,20,30,40,50];
//slice
const arr2 =arr1.splice(0,2,); 
console.log(arr2);
//splice
const arr3 =arr1.splice(0,2,"suyash","adi"); 
console.log(arr1);
console.log(arr3);
// 
const arr4=[10,"Rohit","Mohit",true];
arr4.sort();
console.log(arr4);
arr4.reverse();
console.log(arr4);

// OBJECTS (very very imp)
