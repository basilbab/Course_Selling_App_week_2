async function signup() {

            const username = document.getElementById('username').value
            const password = document.getElementById('password').value
            const role = document.getElementById('role').value
            let userData = {
                username: username,
                password: password,
                role: role
            };
            await fetch("http://localhost:3000/user/signup", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(userData)
            })
                .then(response => {
                    return response.json();
                })
                .then(data => {
                   
                    // Case 2: Registration success
                    if (data.success === true) {
                        alert(data.data);
                        window.location.href = "http://localhost:3000/signin";
                        return;
                    }
                    else
                    {
                        alert(data.data);
                    }
                   

                    
                })
                .catch(error => {
                    
                    alert(error);
                });

        }