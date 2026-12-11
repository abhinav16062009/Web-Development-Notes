let api = "https://jsonplaceholder.typicode.com/users"
fetch(api)
.then((rawData)=>{
    return rawData.json()
})
.then((res)=>{
    console.log(res)
})
.catch((error)=>{
   console.log("Error is coming from fetch API") 
})

