

async function signin()
{
   const username=document.getElementById('username').value
   const password=document.getElementById('password').value
   let userData={
    username:username,
    password:password
   }
   await fetch("http://localhost:3000/user/signin", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(userData)
    }).then((response)=>response.json())
    .then((data)=>{
        if(data.success===true)
        {       
                localStorage.setItem('token',data.token)
                if(data.role==='admin')
                {
                    window.location.href = "http://localhost:3000/admin_dash";
                    return;
                }
                else
                {
                    window.location.href = "http://localhost:3000/user_dash";
                    return;
                }
                
        }
        else
        {
            alert('Invalid Login credentials!')
        }
    })
    .catch((err)=>
    {
        alert('Oops!. Something went wrong!'+err)
    })
}
