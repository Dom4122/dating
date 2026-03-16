
let seconds=30

function startCall(){

navigator.mediaDevices.getUserMedia({video:true,audio:true})
.then(stream=>{

document.getElementById("localVideo").srcObject=stream

startTimer()

})

}

function startTimer(){

let interval=setInterval(()=>{

seconds--

document.getElementById("timer").innerText="Free seconds left: "+seconds

if(seconds<=0){

alert("Free time ended. Payment required to continue.")
clearInterval(interval)

}

},1000)

}
