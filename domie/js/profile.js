
function updateProfile(){

let file=document.getElementById("photo").files[0]
let bio=document.getElementById("bio").value

let user=auth.currentUser

let ref=storage.ref("profiles/"+user.uid)

ref.put(file).then(()=>{

ref.getDownloadURL().then(url=>{

db.collection("users").doc(user.uid).update({
photo:url,
bio:bio
})

document.getElementById("profileImage").src=url

alert("Profile updated")

})

})

}
