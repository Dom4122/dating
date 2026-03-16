
function sendMessage(){

let msg=document.getElementById("message").value

db.collection("messages").add({
text:msg,
time:Date.now()
})

}

db.collection("messages").orderBy("time").onSnapshot(snapshot=>{

let html=""

snapshot.forEach(doc=>{

html+="<p>"+doc.data().text+"</p>"

})

document.getElementById("chatBox").innerHTML=html

})
