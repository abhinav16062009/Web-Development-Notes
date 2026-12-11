// // {
// //     key : "value",
// //     key2 : "value2"
// // }

let obj1 = {
    Name: "Abhinav Singh",
    university: "GLA Uni",
    RollNo: 3,
    isEligible : true,
    "space key" : "test",
    accountInfo : {
        bankName : "ICICI",
        accountType : "savings",
        amount : "10000"
    }
}

// console.log(obj1);
// console.log(obj1.Name);
// console.log(obj1["isEligible"]);

// console.log(obj1.accountInfo.amount);

// obj1["isEligible"] = false // updating the value 

// // OBJECT METHOD 

// Object.freeze(obj1); // changes wont affect, except changes made before this line (line 26)
// Object.keys(obj1); // returns the keys of the object
// Object.values(obj1); // returns the values of the object
// Object.entries(obj1); // returns the key value pair in array format

// console.log(Object.keys(obj1)); 
// console.log(Object.values(obj1));
// console.log(Object.entries(obj1));

// console.log(obj1.hasOwnProperty("Name")); // checks if the key is present in the object or not
 
let obj2 = {
    name : "hi",
    age : 24
}

// Object.assign(obj2, obj1); // copies the properties of obj1 to obj2
// Object.assign(obj2, {gender : "male"}); // adds new key value pair to obj2
// console.log(obj2);

// SPREAD OPERATIONS 

// let arr1 = [1,2,3,4,5];
// let arr2 = [6,7,8,9,10];
// let arr3 = [...arr1, ...arr2]; // combines both arrays
// console.log(arr3); // [1,2,3,4,5,6,7,8,9,10]

// console.log({...obj1, ...obj2}); // combines both objects

// Deconstruction

// let {Name:meraNaam, university, RollNo} = obj1; // deconstructing the object
// console.log(meraNaam, university, RollNo); // Abhinav Singh GLA Uni 3



