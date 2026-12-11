// setTimeout() - clearTimeout()
// setInterval() - clearInterval()
// callBacks
// promises
// fetch
// async/await

// setTimeout(callback Function, time in milisecond)
// clearTimeout(reference)

// console.log("first")
// let one = setTimeout(() => {console.log("Timeout -1 ")},3000)
// let two = setTimeout(() => {console.log("Timeout - 2")},2000)
// let three = setTimeout(() => {console.log("Timeout - 3")},0)
// console.log("second")
// clearTimeout(two)

// SET INTERVAL 

// setInterval(callback fn, time MS)
// clearInterval (ref)

// let one = setInterval(() => {console.log("Timeout - 1")},1000)

// setTimeout(()=> {clearInterval(one)},5000)   // it will run 4 times

// PROMISES 

new Promise((resolve, reject)=>{
    let number = 10;
    if(number%2==0){
        console.log("Promise is resolved")
        resolve("Abhinav Singh")
    } else {
        console.log("Promise is rejected")
        reject()
    }
})

// PROMISE HANDLING

.then((data)=>{console.log("I am coming from resolved statement")
    console.log(data)
}) 
.catch(()=>{console.log("I am coming from rejected statement")})

.finally(()=>{console.log("I will run all the time")})
