
async function showRechargeSuccess(message) {
    let token = localStorage.getItem('token')
    const rechargeAmount = parseInt(document.getElementById('recharge-box').value)
    if (rechargeAmount > 0) {
        const userData = {
            amount: rechargeAmount
        }
        await fetch("http://localhost:3000/admin/wallet/add", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "token": token
            },
            body: JSON.stringify(userData)

        }).then((response) => response.json())
            .then((data) => {
                if (data.success == true) {
                    currentBalance = document.getElementById('current-balance')
                    currentBalance.innerHTML = `Current Balance : ₹${data.data.wallet}`
                    let popup = document.getElementById("successPopup");
                    popup.innerHTML = message;
                    popup.style.display = "block";
                    setTimeout(() => {
                        popup.style.display = "none";
                    }, 2000);
                    document.getElementById('recharge-box').value = ''
                }
                else {
                    alert('Oops! . Recharge failed!')
                }
            })
            .catch((err) => {
                alert('Oops! . Recharge failed!')
            })
    }
    else {
        alert('Please enter a valid recharge amount')
    }

}

async function purchaseCourse(id) {
    let token = localStorage.getItem('token')
    await fetch(`http://localhost:3000/user/courses/${id}/purchase`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "token": token
        },
    })
        .then((response) => response.json())
        .then((data) => {
            if (data.success === true) {
                const popup = document.getElementById('successPopup');
                popup.style.display = 'block';
                setTimeout(() => {
                    popup.style.display = 'none';
                }, 3000);
            }
            else {
                alert('You have already purchased this course!')
            }
        })
}
async function loadContent(option) {
    let token = localStorage.getItem('token')
    let area = document.getElementById("contentArea");
    if (option == "wallet") {
        await fetch("http://localhost:3000/user/me", {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                "token": token
            },


        }).then((response) => response.json())
            .then((data) => {
                if (data.success) {
                    let userData = data.data
                    area.innerHTML = `
                <h2>Wallet Recharge</h2>
        <p id='current-balance'>
        Current Balance : ₹${userData.wallet}
        </p>
        <input type="number" placeholder="Enter recharge amount" id="recharge-box">
        <button onclick="showRechargeSuccess('Wallet Recharge Successful')">
        Recharge
        </button>
        `;

                }
            })


    }

    else if (option == "courses") {
        let token = localStorage.getItem('token')
        await fetch("http://localhost:3000/user/courses", {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                "token": token
            },


        }).then((response) => response.json())
            .then((data) => {
                area.innerHTML = `<h2>All Courses</h2>
<div class="course-list">
<div class="course-card">
<div class="course-info" id="course_info">
</div>
</div>
</div>
`

                const courseData = data.data

                courseData.forEach(element => {
                    const heading = document.createElement('h3')
                    heading.innerHTML = `${element.title}`
                    const description = document.createElement('p')
                    description.innerHTML = `${element.description}`
                    const price = document.createElement('p')
                    price.setAttribute('class', 'course-price')
                    price.innerHTML = `₹${element.price}`
                    const purchaseButton = document.createElement('button')
                    purchaseButton.innerText = 'Purchase Now';
                    purchaseButton.setAttribute('onclick', `purchaseCourse(${element.id})`)
                    parentNode = document.getElementById('course_info')
                    parentNode.appendChild(heading)
                    parentNode.appendChild(description)
                    parentNode.appendChild(price)
                    parentNode.appendChild(purchaseButton)
                });
            })



    }
    else if (option == "mycourses") {
        let token = localStorage.getItem('token')
        await fetch("http://localhost:3000/user/purchased", {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                "token": token
            },


        }).then((response) => response.json())
            .then((data) => {
                if (data.success === true) {
                    area.innerHTML = `<h2>My Purchased Courses</h2>
<div class="course-list">
<div class="course-card">
<div class="course-info" id="purchased_course_info">
</div>
</div>
</div>
`

                    const courseData = data.message

                    courseData.forEach(element => {
                        const heading = document.createElement('h3')
                        heading.innerHTML = element
                        const purchaseButton = document.createElement('button')
                        purchaseButton.innerText = 'Continue';
                        parentNode = document.getElementById('purchased_course_info')
                        const line = document.createElement('hr');
                        line.style.border = "none";               
                        line.style.height = "2px";                
                        line.style.backgroundColor = "#007bff";       
                        line.style.margin = "20px 0";     
                        
                        parentNode.appendChild(heading)
                        parentNode.appendChild(purchaseButton)
                        parentNode.appendChild(line);
                    });


                }
                else {

                }
            })




    }
}
async function openProfile() {

    let token = localStorage.getItem('token')
    await fetch("http://localhost:3000/user/me", {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
            "token": token
        },

    }).then((response) => response.json())
        .then((data) => {
            if (data.success) {
                let userData = data.data
                document.getElementById("profileModal").style.display = "block";
                const parentNode = document.getElementById('profile_me')
                parentNode.innerHTML = ''
                const userId = document.createElement('p')
                userId.innerHTML = `UserID:${userData.id}`
                const userName = document.createElement('p')
                userName.innerHTML = `Username:${userData.username}`
                const role = document.createElement('p')
                role.innerHTML = `Role:${userData.role}`
                const wallet = document.createElement('p')
                wallet.innerHTML = `Wallet:${userData.wallet}`
                const logoutButton=document.createElement('button')
                logoutButton.setAttribute('onclick','logout()')
                logoutButton.innerHTML='Logout'
                parentNode.appendChild(userId)
                parentNode.appendChild(userName)
                parentNode.appendChild(role)
                parentNode.appendChild(wallet)
                parentNode.appendChild(logoutButton)

            }
        })


}


function logout()
{
    localStorage.removeItem('token')
    window.location.href = "http://localhost:3000/signin"
}
function closeProfile() {

    document.getElementById("profileModal").style.display = "none";

}


window.onclick = function (event) {


    let modal = document.getElementById("profileModal");

    if (event.target == modal) {

        modal.style.display = "none";
    }

}



