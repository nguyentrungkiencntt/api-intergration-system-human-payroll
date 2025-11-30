const { EmployeeMYSQL } = require("../models/index");


class PayrollService {
    findAll() {
        return new Promise(async (relsove, reject) => {
            try {
                const responsive = await EmployeeMYSQL.findAll({});
                return relsove({
                    error: responsive ? 0 : 1,
                    message: responsive ? 'Get success!' : 'Get fail!',
                    data: responsive
                })
            } catch (error) {
                reject(error);
            }
        })
    }
}

module.exports = new PayrollService();