// var name="Abhinav";
// console.log(name);
// let classroom="CG";
// console.log(classroom);

// const name="Abhinav";
// console.log(name);
// let name="Shaurya";
// console.log(name);

// let name="";
// while(name==""){
//     console.log("Please enter your name");
// }

// for(let i=0; i<=5; i++){
//     console.log(i);
// }

// while(true){
//     console.log("Please enter your name");
// }


let a="frontend";
console.log(a.slice(-3));

// a=["Abhinav","Shaurya","Rohit","Saurabh"];
// for(let i=0; i<a.length; i++){
//     console.log(a[i]);
// }

//  let str = "Abhinav";
//  let str1 = 'Shaurya';
//  let str2 = `Rohit1`;
 
// let a = null;
// let b = undefined;    // let b;
// console.log(a);
// console.log(b);

// let num = 5;
// console.log(typeof(num));

// data type of null is object

// console.log(null == 0); // false
// console.log(null === 0); // false

// console.log( null >= 0); // true
// console.log( null <= 0); // true  // js type conversion , null object is converted to 0

// let obj = {
//     name: "Abhinav",
//     age: 20,
//     "mobile no": 1234567890
// };
// console.log(obj.name);
// console.log(obj["age"]);
// console.log(obj["mobile no"]);

// let obj1 = {
//     name: "Abhinav",
//     age: 20,
//     "mobile no": 1234567890
// };

// let obj2 = obj1;
// obj2.name = "Shaurya";
// console.log(obj1);
// console.log(obj2);     // same memory location is shared by both obj1 and obj2 in call by reference

// let str = new String("Abhinav");
// console.log(str);
// console.log(typeof(str));  // object

// STRING METHODS

// let str = "Abhinav";
// console.log(str.length);
// console.log(str.toUpperCase());
// console.log(str.toLowerCase());
// console.log(str.charAt(0));
// console.log(str.indexOf("a"));

// let str = "   Abhinav     ";
// console.log(str.trim());
// console.log(str.trimStart());
// console.log(str.trimEnd());

// let str = "Abhinav";
// console.log(str.includes("a"));  // true 
// console.log(str.startsWith("A"));  // true
// console.log(str.endsWith("v"));  // true

// let str = "Abhinav";
// console.log(str.split(""));  // ["A", "b", "h", "i", "n", "a", "v"]

// let str = "Abhinav";
// let str1 = str.split("");
// console.log(str1.reverse());  // ["v", "a", "n", "i", "h", "b", "A"]
// console.log(str1.join(""));  // "vanihbA"

//  let str = "GLA UNIVERSITY";
//  let r = str.split("").reverse().join("");
//  console.log(r);  // YTISREVINU ALG

// console.log(null); //null
// console.log(null==0);  // false

// console.log(5=="5"); // true , same value does not check datatyoe
// console.log(5==="5"); //false

// let num=123.456;
// console.log(num.toFixed(2));  // "123.46"
// console.log(num.toPrecision(4));  // "123.5"

// Math methods

// console.log(Math.PI);  // 3.141592653589793
// let num = 123.45;
// console.log(Math.ceil(num));  // 124  // rounds up
// console.log(Math.floor(num));  // 123  // rounds down
// console.log(Math.round(num));  // 123   // rounds to nearest integer
// console.log(Math.sqrt(16));  // 4
// console.log(Math.pow(2,3));  // 8

// console.log(Math.random());  // random number between 0 and 1
// console.log(Math.floor(Math.random()*10));  // random number between 0 and 9
// console.log(Math.floor(Math.random()*10)+1);  // random number between 1 and 10

// for random value between 250 and 350
// console.log(Math.floor(Math.random() * (350 - 250)) + 250);  // random number between 250 and 350
// console.log(Math.floor(((Math.random()*10)+25)*10))  

//ARRAYS

// let arr = [1,2,3,4,5];
// console.log(arr);

// //to print length
// console.log(arr.length);

// //to print last element
// console.log(arr[arr.length-1]);

// let a=arr.pop();  // removes last element and returns it
// console.log(a);
// console.log(arr);

// arr.push(6); // adds element at the end of array
// console.log(arr);

// console.log(arr.shift());  // removes first element and returns it
// console.log(arr);

// arr.unshift(0);  // adds element at the beginning of array
// console.log(arr);

// console.log(arr.slice(1,4));  // [2,3,4]  // returns a new array from index 1 to 3
// //*** //console.log(arr.splice(1,3)); // [2,3,4]  // removes elements from index 1 to the delete count including index 1 and returns them
// console.log(arr);  // [1,5]  // original array is modified

