const services = require("../services/payroll.service");

class PayrollController {
    async findAll(req, res) {
        try {
            const responsive = await services.findAll();
            return res.status(200).json(responsive);
        } catch (error) {
            return res.status(501).json({
                error: -1,
                message: 'Interal Server Error'
            })
        }
    }
}

module.exports = new PayrollController();