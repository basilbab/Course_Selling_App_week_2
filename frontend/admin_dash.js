

function showSuccess(msg) {
    let popup = document.getElementById("successPopup");
    popup.innerHTML = msg;
    popup.style.display = "block";
    setTimeout(() => {
        popup.style.display = "none";
    }, 2000);
}
async function updateCourse(id)
{
    let token=localStorage.getItem('token')
    const title=document.getElementById(`titleInput${id}`).value
    const description=document.getElementById(`description${id}`).value
    const price=parseInt(document.getElementById(`priceInput${id}`).value)
    const userData={

        title: title,
        description: description,
        price: price

    }
    await fetch(`http://localhost:3000/admin/courses/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            'token': token

        },
        body: JSON.stringify(userData)
    })
    .then((response)=>response.json())
    .then((data)=>{
        if(data.success===true)
        {
              showSuccess('Course Added Successfully')
        }
        else
        {
            alert('This course is not created by you!. Not Possible to update')
        }
    })

}
async function addCourse() {
    let token = localStorage.getItem('token')
    const title = document.getElementById('title').value
    const description = document.getElementById('description').value
    const price = parseInt(document.getElementById('price').value)
    let userData = {

        title: title,
        description: description,
        price: price

    }
    await fetch("http://localhost:3000/admin/courses", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            'token': token

        },
        body: JSON.stringify(userData)
    })
        .then((response) => response.json())
        .then((data) => {
            if (data.success === true) {
                showSuccess('Course Added Successfully')
                document.getElementById('title').value = ''
                document.getElementById('description').value = ''
                document.getElementById('price').value = ''
            }
            else {
                alert('Oops! Something went wrong!')
            }
        })
}
async function loadContent(option) {
    let area = document.getElementById("contentArea");
    if (option == "add") {
        area.innerHTML = `
<h2>Add Course</h2>
<input id='title' placeholder="Course Title">
<br>
<textarea id='description' placeholder="Course Description"></textarea>
<br>
<input id='price' placeholder="Course Price">
<br>
<button onclick="addCourse()">
Add Course
</button>
`;

    }

    else if (option == "created") {
        area.innerHTML = `
<h2>My Created Courses</h2>
<div class="course-list">
<div class="course-card" id="course_card">
<div class="course-info" id="course_info">
</div>
</div>
</div>
`;

        let token = localStorage.getItem('token')

        await fetch("http://localhost:3000/admin/courses", {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                'token': token

            },

        }).then((response) => response.json())
            .then((data) => {
                let userData = data.data
                userData.forEach(element => {
                    const title = document.createElement('h3')
                    title.innerHTML = element.title
                    const description = document.createElement('p')
                    description.innerHTML = element.description
                    const price = document.createElement('p')
                    price.setAttribute('class', 'course-price')
                    price.innerHTML = '₹' + element.price
                    const customLine = document.createElement('div');

                    // 2. Set the styles all at once using cssText
                    customLine.style.cssText = `
    border-bottom: 2px solid #007bff;
    width: 100%;
    margin: 15px auto;
`;

                    // 3. Append it to your container

                    const masterDiv = document.getElementById('course_info')
                    masterDiv.appendChild(title)
                    masterDiv.appendChild(description)
                    masterDiv.appendChild(price)
                    masterDiv.appendChild(customLine);



                });
            })


    }

    else if (option == "edit") {
        area.innerHTML = `
<h2>Edit Course</h2>
<div class="course-list" id="course_list">

</div>
`;

        let token = localStorage.getItem('token')

        await fetch("http://localhost:3000/admin/courses", {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                'token': token

            },

        }).then((response) => response.json())
            .then((data) => {
                let userData = data.data
                userData.forEach(element => {
                    let id=element.id
                    const titleInput = document.createElement('input')
                    titleInput.setAttribute('id',`titleInput${id}`)
                    titleInput.type = 'text'
                    titleInput.value = element.title
                    const description = document.createElement('textarea')
                    description.setAttribute('id',`description${id}`)
                    description.innerHTML = element.description
                    const priceInput = document.createElement('input')
                    priceInput.setAttribute('id',`priceInput${id}`)
                    priceInput.value = element.price
                    const updateButton = document.createElement('button')
                    updateButton.setAttribute('onclick', `updateCourse(${element.id})`)
                    updateButton.innerHTML = 'Update Course'
                    const mainDiv = document.createElement('div')
                    mainDiv.setAttribute('class', 'course-info')
                    mainDiv.setAttribute('id', 'course_info')
                    mainDiv.appendChild(titleInput)
                    mainDiv.appendChild(description)
                    mainDiv.appendChild(priceInput)
                    mainDiv.appendChild(updateButton)
                    const customLine = document.createElement('div');

                    
                    customLine.style.cssText = `
    border-bottom: 2px solid #007bff;
    width: 100%;
    margin: 15px auto;
`;
                    mainDiv.appendChild(customLine)
                   
                    const masterDiv = document.createElement('div')
                    masterDiv.setAttribute('class', 'course-card')
                    masterDiv.setAttribute('id', 'course_card')
                    masterDiv.appendChild(mainDiv)
                   
                    const parentNode = document.getElementById('course_list')
                    parentNode.appendChild(mainDiv)
                });
            })


    }

    else if (option == "all") {
        area.innerHTML = `
<h2>My All Courses</h2>
<div class="course-list">
<div class="course-card" id="course_card">
<div class="course-info" id="course_info">
</div>
</div>
</div>
`;

        let token = localStorage.getItem('token')

        await fetch("http://localhost:3000/admin/courses", {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                'token': token

            },

        }).then((response) => response.json())
            .then((data) => {
                let userData = data.data
                userData.forEach(element => {
                    const title = document.createElement('h3')
                    title.innerHTML = element.title
                    const description = document.createElement('p')
                    description.innerHTML = element.description
                    const price = document.createElement('p')
                    price.setAttribute('class', 'course-price')
                    price.innerHTML = '₹' + element.price
                    const customLine = document.createElement('div');

                    // 2. Set the styles all at once using cssText
                    customLine.style.cssText = `
    border-bottom: 2px solid #007bff;
    width: 100%;
    margin: 15px auto;
`;

                    // 3. Append it to your container

                    const masterDiv = document.getElementById('course_info')
                    masterDiv.appendChild(title)
                    masterDiv.appendChild(description)
                    masterDiv.appendChild(price)
                    masterDiv.appendChild(customLine);



                });
            })
    }
}
async function openProfile() {
    document.getElementById("profileModal").style.display = "block";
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
                const logoutButton = document.createElement('button')
                logoutButton.setAttribute('onclick', 'logout()')
                logoutButton.innerHTML = 'Logout'
                parentNode.appendChild(userId)
                parentNode.appendChild(userName)
                parentNode.appendChild(role)
                parentNode.appendChild(logoutButton)

            }
        })
}
function logout() {
    localStorage.removeItem('token')
    window.location.href = "http://localhost:3000/signin"
}
function closeProfile() {
    document.getElementById("profileModal").style.display = "none";
}

window.onclick = function (e) {
    let modal = document.getElementById("profileModal");
    if (e.target == modal) {
        modal.style.display = "none";
    }
}

