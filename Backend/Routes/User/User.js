const express = require('express');
const { CreateUser, loginUser } = require("../../Controller/User/User.js")
const routes = express.Router()



routes.post("/CreateUser",CreateUser);
routes.post("/login", loginUser)

module.exports = routes;