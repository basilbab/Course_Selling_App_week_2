import express from 'express'
import { getCurrentUser, signinAuthentication, signupAuthentication } from '../controllers/auth.js'
import { authAdminMiddleWare, authMiddleWare, authUserMiddleWare } from '../middlewares/auth_middleware.js'
import { userCoursePurchase, userGetAllPurchases, userWalletAdd } from '../controllers/user/user_controller.js'
import { adminAddCourse, adminEditCourse, adminGetCourse, getAllCourse } from '../controllers/admin/admin_controller.js'


const authRouter = express.Router()


authRouter.post('/signup', signupAuthentication)
authRouter.post('/signin', signinAuthentication)
authRouter.post('/wallet/add', authMiddleWare, userWalletAdd)
authRouter.post('/courses', authAdminMiddleWare, adminAddCourse)
authRouter.put('/courses/:courseId',authAdminMiddleWare,adminEditCourse)
authRouter.get('/courses',getAllCourse)
authRouter.post('/courses/:courseId/purchase',authUserMiddleWare,userCoursePurchase)
authRouter.get('/purchased',authUserMiddleWare, userGetAllPurchases)
authRouter.get('/me',authMiddleWare, getCurrentUser)


export default authRouter