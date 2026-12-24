// here we destructuing Router from express
const {Router} = require("express")
const authController = require("../controllers/auth.controller")
const authMiddleware = require("../middlewares/auth.middleware")

const router = Router()


router.post("/register", authController.registerUser )


router.post("/login", authController.loginUser )


// ya request tab tq getMe ka pass nai poncge gye jab taq user ka pass valid token nai ho ga, mean pahle request authUser ka pass jahe gyi than getMe ka pass
router.get("/get-me", authMiddleware.authUser, authController.getMe)



router.get("/logout", authController.logoutUser)

module.exports = router;