let t = document.getElementById("text");
let start = document.getElementById("start");
let stop = document.getElementById("stop");
let reset = document.getElementById("reset")
let time = 0
let timer

start.addEventListener("click",()=>{
    timer = setInterval(()=>{
        time=time+1
        t.innerText=time + " sec"
    },1000)
})
stop.addEventListener("click",()=>{
    clearInterval(timer)
})
reset.addEventListener("click",()=>{
    clearInterval(timer)
    time=0
    t.innerText=("0 sec")
})

