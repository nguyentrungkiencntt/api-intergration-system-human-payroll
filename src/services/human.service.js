const { EmployeeMSSQL } = require("../models/index");


class HumanService {
    findAll() {
        return new Promise(async (relsove, reject) => {
            try {
                const responsive = await EmployeeMSSQL.findAll({});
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

module.exports = new HumanService();