import z, { ZodAny } from 'zod'
import { required } from 'zod/mini'
import { getCourses, saveCourses } from '../../core/course_access.js';
import { getCourseId, setCourseId } from '../../core/course_id_access.js';
const requiredAddCourseBody = z.object({
    title: z.string().min(1).max(100),
    description: z.string().min(1).max(100),
    price: z.int()
});

export function adminAddCourse(req, res) {

    const parsedWithSuccess = requiredAddCourseBody.safeParse(req.body)
    if (parsedWithSuccess.success) {
        let user = req.user
        let courses = req.courses
        if (parsedWithSuccess.data.price > 0) {
            let course = getCourseId()
            let id = course.course_id + 1

            courses.push({
                "id": id,
                "title": parsedWithSuccess.data.title,
                "description": parsedWithSuccess.data.description,
                "price": parsedWithSuccess.data.price,
                "createdBy": user.id
            })
            saveCourses(courses)
            setCourseId({
                course_id: id
            })
            res.status(200).send({
                success: true,
                data: "Course Added Successfully!"
            })
        }
        else {
            res.status.send({
                success: false,
                data: 'Course price cannot be zero!'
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
export function adminEditCourse(req, res) {
    const parsedWithSuccess = requiredAddCourseBody.safeParse(req.body)
    if (parsedWithSuccess.success) {
        let course_id = parseInt(req.params.courseId)
        let courses = req.courses
        let filteredUser = req.user
        let filteredCourse = courses.find((c) => c.id === course_id)
        if (filteredCourse) {
            if (filteredCourse.createdBy === filteredUser.id) {
                filteredCourse.title = parsedWithSuccess.data.title,
                    filteredCourse.description = parsedWithSuccess.data.description,
                    filteredCourse.price = parsedWithSuccess.data.price
                saveCourses(courses)
                res.status(200).send({
                    success: true,
                    data: "Course updated successfully"
                })
            }
            else {
                res.status(400).send({
                    success: false,
                    data: "You did not create this course"
                })
            }
        }
        else {
            res.status(400).send({
                success: false,
                data: "No such course found!"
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

export function adminGetCourse(req, res) {
    let courses = req.courses
    let filteredUser = req.user
    let filteredCourse = courses.filter((c) => c.createdBy === filteredUser.id)
    if (filteredCourse) {
        res.status(200).send({
            success: true,
            data: filteredCourse
        })
    }
    else {
        res.status(400).send({
            success: false,
            data: "No courses found!"
        })
    }
}

export function getAllCourse(req, res) {
    let courses = getCourses()
    res.status(200).send({
            success: true,
            data: courses
        })
}