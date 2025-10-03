        const name = document.getElementById("name") 
        const email = document.getElementById("email")

        const register = document.getElementById("register-button")

        register.addEventListener("click", function(e) {
            alert("Hello " + name.value );
        })