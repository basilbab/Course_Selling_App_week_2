import z, { ZodAny } from 'zod'
import { required } from 'zod/mini'
import { getUsers, saveUsers } from '../../core/data_access.js';
import { getAllCourse } from '../admin/admin_controller.js';
const requiredWalletAddBody = z.object({
    amount: z.int()
});


export function userWalletAdd(req, res) {
    const parsedWithSuccess = requiredWalletAddBody.safeParse(req.body)
    if (parsedWithSuccess.data.amount > 0) {
        let token = req.token
        let users = req.users
        let filteredUser = users.find((u) => u.token === token)
        if (filteredUser) {
            if (parsedWithSuccess.data.amount > 0) {
                filteredUser.wallet += parsedWithSuccess.data.amount
                saveUsers(users)
                res.status(200).send({
                    success: true,
                    data: filteredUser
                })
            }
            else {
                res.status(400).send({
                    success: true,
                    data: 'Topup amount should be greater than 0!'
                })
            }
        }
        else {
            res.status(400).send({
                success: true,
                data: 'Oops something went wrong!'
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

export function userCoursePurchase(req, res) {
    let course_id = req.params.courseId
    let courses = req.courses
    let user_id = req.user_id
    let users = getUsers()
    let filteredUser = users.find((u) => u.id == user_id)
    let filteredCourse = courses.find((e) => e.id == course_id)
    let walletBalance = 0
    if (filteredUser.purchasedCourses.find((p) => p.course_id === course_id)) {
        res.status(400).send({
            success: false,
            data: 'You have already purchased this course!'
        })
    }
    else {
        if (filteredCourse) {
            if (filteredUser.wallet >= filteredCourse.price) {
                filteredUser.wallet = filteredUser.wallet - filteredCourse.price
                walletBalance = filteredUser.wallet
                filteredUser.purchasedCourses.push({
                    course_id: course_id
                })
                saveUsers(users)
                res.status(200).send({
                    "success": true,
                    "message": "Course purchased",
                    "remainingWallet": walletBalance
                })
            }
            else {
                res.status(400).send({
                    success: false,
                    data: 'You dont have enough balance in the wallet'
                })
            }
        }
        else {
            res.status(400).send({
                success: true,
                data: 'No such course found!'
            })
        }
    }
}

export function userGetAllPurchases(req, res) {
    let courses = req.courses
    let user_id = req.user_id
    let users = getUsers()
    let fileUsers = users.find((u) => u.id == user_id)
    let purchasedCourses = fileUsers.purchasedCourses
    const purchasedCourseNames = purchasedCourses.map((purchased) => {

        const course = courses.find(
            (c) => c.id === Number(purchased.course_id)
        );

        return course.title;
    });
    if(purchasedCourseNames.length>0)
    {
         res.status(200).send({
                    "success": true,
                    "message": purchasedCourseNames,
                    
                })
    }
    else{
        res.status(400).send({
                success: true,
                data: 'No purchase found!'
            })
    }
    
}