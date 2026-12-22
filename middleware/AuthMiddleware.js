const JWT = require("../util/JWT")

const AuthMiddleware = (req, res, next) => {
    let token = req.headers.authorization || (req.cookies && req.cookies.token)
    if (token && token.startsWith('Bearer ')) 
        token = token.slice(7)
    if (!token) {
        if (req.originalUrl.startsWith("/api")) {
            return res.status(401).send({ ok: 0, message: "No token" })
        }
        return res.redirect("/login")
    }

    const payload = JWT.verify(token)
    if (!payload) {
        if (req.originalUrl.startsWith("/api")) {
            return res.status(401).send({ ok: 0, message: "Invalid token" })
        }
        return res.redirect("/login")
    }

    req.user = payload
    next()
}

module.exports = AuthMiddleware