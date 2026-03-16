
function register(){

let name=document.getElementById("name").value
let email=document.getElementById("email").value
let password=document.getElementById("password").value

auth.createUserWithEmailAndPassword(email,password)
.then((cred)=>{

db.collection("users").doc(cred.user.uid).set({
name:name,
email:email,
bio:"",
photo:""
})

alert("Account created")
window.location="dashboard.html"

})

}

function login(){

let email=document.getElementById("email").value
let password=document.getElementById("password").value

auth.signInWithEmailAndPassword(email,password)
.then(()=>{

window.location="dashboard.html"

})

}

function logout(){

auth.signOut()
.then(()=>{

window.location="login.html"

})

}
