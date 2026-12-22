var express = require('express')
const UserController = require('../controllers/UserController')
const AuthMiddleware = require('../middleware/AuthMiddleware')
var router = express.Router()

router.get('/', function (req, res, next) {
    res.send('respond with a resource')
})

router.post("/user", UserController.addUser)
router.put("/user/:myid", AuthMiddleware, UserController.updateUser)
router.delete("/user/:id", AuthMiddleware, UserController.deleteUser)
router.get("/user", AuthMiddleware, UserController.getUser)

router.post("/login", UserController.login)
router.post("/logout", UserController.logout)
router.get("/profile", AuthMiddleware, UserController.profile)

module.exports = router