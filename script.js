let fname = document.getElementById("name")
let username = document.getElementById("username")
let fo = document.getElementById("myForm")
let disabled = document.getElementById("display")
let password = document.getElementById("password")
let passwordd = document.getElementById("passwordd")
let dispay = document.getElementById("dispay")
fo.addEventListener('submit', (e) => {
    e.preventDefault();
});

function reg(){
    let unameval = username.value
    let ulen = unameval.length
    let fnameval = fname.value
    let flen = fnameval.length
    let pval = password.value
    if(password.value == passwordd.value){
        if(ulen <= 0){
            alert("Input Your name")
        }
        else if( flen <= 0){
            alert("Input username")
        }
        else if(pval.length  <= 0){
            alert("Input Password")
        }
        else{
            alert('Congratulations, You have sucessfully created an account!');
            setTimeout(() => {
                window.location.href = "login.html";
            },)
            let user = {
                name: document.getElementById("name").value,
                usename: document.getElementById("username").value,
                password: document.getElementById("password").value
            }
            localStorage.setItem("user", JSON.stringify(user))jdxrgtk
        }
    }
    else{
        alert("Passwords are not similar")
    }
}
function lin(){
    let useinfo = JSON.parse(localStorage.getItem("user"))
    let infor = JSON.parse(localStorage.getItem("user")).usename
    let pass = JSON.parse(localStorage.getItem("user")).password
    console.log(infor)
    console.log(pass)
    console.log(document.getElementById("password").value)
    let passd = document.getElementById("password").value
    let useame = document.getElementById("username").value
    if(passd == pass && useame == infor){
        alert('Login Successful!');
        setTimeout(() => {
            window.location.href = "dashboard.html";
        },)
        let nam = JSON.parse(localStorage.getItem("user")).usename
        dispay.value = nam
    }
    else{
        alert("username or password is incorrect")
    }
}





function clare(){
    let useinfo = JSON.parse(localStorage.getItem("user")).name
    let infor = JSON.parse(localStorage.getItem("user")).usename
    let pass = JSON.parse(localStorage.getItem("user")).password
    console.log(useinfo)
    console.log(infor)
    console.log(pass)
    localStorage.clear()
    alert("Logout Successful")
    setTimeout(() => {
        window.location.href = "index.html";
    },)
}

function ret(){
    let dislay = document.getElementById("dislay")
    let pad = JSON.parse(localStorage.getItem("user")).password
    let useame = document.getElementById("username").value
    let infor = JSON.parse(localStorage.getItem("user")).usename
    if(useame == infor){
        dislay.value = pad
    }
    else{
        alert("Invalid Username")
    }
}

function load(){
    let user = JSON.parse(localStorage.getItem("user")).usename
    let pass = JSON.parse(localStorage.getItem("user")).password

    if(user.value = ""){
        setTimeout(() => {
            window.location.href = "http://127.0.0.1:5501/index.html";
        },)
    }
    // else{
    //     // setTimeout(() => {
    //     //     window.location.href = "http://127.0.0.1:5501/login.html";
    //     // },)
    // }
}