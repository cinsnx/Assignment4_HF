const UserService = require("../services/UserService")
const JWT = require("../util/JWT")

const UserController = {
    // 新增用户 / 注册
    addUser: async (req, res) => {
        try {
            const username = (req.body.username || "").trim()
            const { password, age } = req.body
            const ageNumber = Number(age)

            if (!username || !password || !Number.isFinite(ageNumber) || ageNumber < 1) {
                return res.send({ ok: 0, message: "All fields are required" })
            }

            const exists = await UserService.findByUsername(username)
            if (exists) {
                return res.send({ ok: 0, message: "Username already exists" })
            }

            await UserService.addUser(username, password, ageNumber)
            res.send({ ok: 1 })
        } catch (err) {
            console.error(err)
            res.send({ ok: 0, message: "Registration failed" })
        }
    },

    updateUser: async (req, res) => {
        console.log(req.body, req.params.myid)
        const { username, age, password } = req.body
        await UserService.updateUser(req.params.myid, username, age, password)
        res.send({ ok: 1 })
    },

    deleteUser: async (req, res) => {
        await UserService.deleteUser(req.params.id)
        res.send({ ok: 1 })
    },

    getUser: async (req, res) => {
        console.log(req.query)
        const { page, limit } = req.query
        const data = await UserService.getUser(page, limit)
        res.send(data)
    },

    // 登录
    login: async (req, res) => {
        try {
            const username =
                typeof req.body.username === "string" ? req.body.username.trim() : ""
            const password =
                typeof req.body.password === "string" ? req.body.password : ""
    
            if (!username || !password) {
                return res.status(400).send({
                    ok: 0,
                    message: "Username and password are required"
                })
            }
    
            const user = await UserService.findByUsername(username)
    
            if (!user || user.password !== password) {
                return res.send({ ok: 0, message: "Invalid username or password" })
            }
    
            const token = JWT.generate({
                _id: user._id,
                username: user.username
            }, "1d")
    
            res.header("Authorization", token)
    
            res.cookie("token", token, {
                httpOnly: false,
                maxAge: 24 * 60 * 60 * 1000,
                sameSite: "lax"
            })
    
            res.send({ ok: 1 })
        } catch (err) {
            console.error(err)
            res.status(500).send({ ok: 0, message: "Login failed" })
        }
    },

    // 登出
    logout: (req, res) => {
        res.clearCookie("token")
        if (req.session) {
            req.session.destroy(() => {
                res.send({ ok: 1 })
            })
        } else {
            res.send({ ok: 1 })
        }
    },

    // 当前登录用户信息
    profile: async (req, res) => {
        const user = await UserService.findById(req.user._id)
        res.send({ ok: 1, data: user })
    }
}

module.exports = UserController