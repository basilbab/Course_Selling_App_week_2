import z, { ZodAny } from 'zod'
import { required } from 'zod/mini'
import { getIds, setIds } from "../core/id_access.js"
import { getUsers, saveUsers } from '../core/data_access.js';
const requiredSignupBody = z.object({
    username: z.string().min(1).max(100),
    password: z.string().min(1).max(100),
    role: z.string().min(1).max(100)
});

const requiredSigninBody = z.object({
    username: z.string().min(1).max(100),
    password: z.string().min(1).max(100),

});
export function signupAuthentication(req, res) {
    const parsedWithSuccess = requiredSignupBody.safeParse(req.body)
    if (parsedWithSuccess.success) {
        const ids = getIds()
        let admin_id = ids.admin
        let user_id = ids.user
        let users = getUsers()
        let filteredSigninUser = users.find((u) => u.username === parsedWithSuccess.data.username)
        if (filteredSigninUser) {
            res.status(400).send({
                success: false,
                data: "User alreday exist!"
            })
        }
        else {
            if (parsedWithSuccess.data.role == 'admin')
                admin_id++
            else
                user_id++
            users.push({
                id: parsedWithSuccess.data.role == 'admin' ? 'admin_' + admin_id : 'user_' + user_id,
                username: parsedWithSuccess.data.username,
                password: parsedWithSuccess.data.password,
                role: parsedWithSuccess.data.role == 'admin' ? "admin" : "user",
                wallet: 0,
                purchasedCourses: [],
                token: null
            })
            saveUsers(users)
            setIds({
                "admin": admin_id,
                "user": user_id
            })
            res.status(200).send({
                success: true,
                data: "Registration Scucessfull"
            })
        }


    }
    else {
        res.json({
            message: "Message incorrect format",
            error: parsedWithSuccess.error.issues.map(e => e.message)
        })
    }
}
export function signinAuthentication(req, res) {
    const parsedWithSuccess = requiredSigninBody.safeParse(req.body)
    if (parsedWithSuccess.success) {
        let users = getUsers()
        let filteredSigninUser = users.find((u) => u.username === parsedWithSuccess.data.username &&
            u.password === parsedWithSuccess.data.password)
        if (!filteredSigninUser) {
            res.status(400).send({
                success: false,
                data: "Invalid Login credentials!"
            })
        }
        else {
            let token = Math.random().toString()
            filteredSigninUser.token = token
            saveUsers(users)
            res.status(200).send({
                success: true,
                data: "Successfully Signed in",
                token: token,
                role:filteredSigninUser.role
            })
        }


    }
    else {
        res.json({
            message: "Message incorrect format",
            error: parsedWithSuccess.error.issues.map(e => e.message)
        })
    }
}

export function getCurrentUser(req, res) {
    let token = req.token
    let users = req.users
    let filteredUser = users.find((u) => u.token === token)
    res.status(200).send({
        success: true,
        data: {
            "id": filteredUser.id,
            "username": filteredUser.username,
            "role": filteredUser.role,
            "wallet": filteredUser.wallet
        }
    })

}