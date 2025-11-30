const express = require("express");
const router = express.Router();
const HumanControllers = require("../controllers/human.controller");

class PayrollRouter {
    init() {
        router.get("/finds", HumanControllers.findAll);
        return router;
    }
}

module.exports = new PayrollRouter();