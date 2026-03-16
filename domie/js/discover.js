
let users=[]
let index=0

function loadUsers(){

db.collection("users").get()
.then(snapshot=>{

snapshot.forEach(doc=>{

users.push(doc.data())

})

showUser()

})

}

function showUser(){

let user=users[index]

document.getElementById("users").innerHTML=

"<h3>"+user.name+"</h3>"+
"<p>"+user.bio+"</p>"

}

function likeUser(){

index++
showUser()

}

function skipUser(){

index++
showUser()

}

loadUsers()
