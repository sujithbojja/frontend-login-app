document
.getElementById("loginForm")
.addEventListener("submit", function(event){

    event.preventDefault();

    let username =
    document.getElementById("username").value;

    let password =
    document.getElementById("password").value;

    /*
      Later this will call Flask API.

      fetch("http://EC2-IP/login")
    */

    if(username=="admin" && password=="12345"){

        localStorage.setItem("username",username);

        window.location.href="dashboard.html";

    }

    else{

        document.getElementById("message").innerHTML =
        "Invalid Username or Password";

    }

});