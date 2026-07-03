import { getUsers } from "../core/data_access.js"
import { getCourses } from "../core/course_access.js"

export function authMiddleWare(req, res, next) {

    const token = req.headers.token
    const users = getUsers()
    const filteredAuthUser=users.find((u) => u.token === token)
    if (!filteredAuthUser) {
        return res.status(400).send({
            success: false,
            data: "Not an authenticated user!"
        })
    }

    req.users=users
    req.token=token
    next()
}

export function authAdminMiddleWare(req, res, next) {

    const token = req.headers.token
    const users = getUsers()
    const filteredAuthUser=users.find((u) => u.token === token && u.role==='admin')
    if (!filteredAuthUser) {
        return res.status(400).send({
            success: false,
            data: "Not an authenticated user!"
        })
    }
    req.courses=getCourses()
    req.user=filteredAuthUser  
     next()
}

export function authUserMiddleWare(req, res, next) {

    const token = req.headers.token
    const users = getUsers()
    const filteredAuthUser=users.find((u) => u.token === token && u.role==='user')
    if (!filteredAuthUser) {
        return res.status(400).send({
            success: false,
            data: "Not an authenticated user!"
        })
    }
    req.courses=getCourses()
    req.user_id=filteredAuthUser.id  
     next()
}

