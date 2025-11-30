const express = require("express");
const router = express.Router();
const PayrollsControllers = require("../controllers/payroll.controller");

class PayrollRouter {
    init() {
        router.get("/finds", PayrollsControllers.findAll);
        return router;
    }
}

module.exports = new PayrollRouter();