const UserModel = require("../model/UserModel")

const UserService = {
    addUser: (username, password, age) => {
        return UserModel.create({ username, password, age })
    },

    findByUsername: (username) => {
        return UserModel.findOne({ username })
    },

    updateUser: (_id, username, age, password) => {
        return UserModel.updateOne({ _id }, { username, age, password })
    },

    deleteUser: (_id) => {
        return UserModel.deleteOne({ _id: _id })
    },

    getUser: (page, limit) => {
        return UserModel.find({}, ["username", "age"])
            .sort({ age: -1 })
            .skip((page - 1) * limit)
            .limit(limit)
    },

    findById: (_id) => {
        return UserModel.findById(_id, ["username", "age"])
    }
}

module.exports = UserService