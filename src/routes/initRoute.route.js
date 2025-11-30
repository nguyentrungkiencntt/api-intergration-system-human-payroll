const payrollInitRoutes = require("./payroll.routes");
const humanInitRoutes = require("./human.routes");

class InitRoutes {

  notFound(req, res, next) {
    res.send("Not Found !");
  }

  init(app) {
    app.use("/api/payroll", payrollInitRoutes.init());
    app.use("/api/human", humanInitRoutes.init());
    return app.use("/", this.notFound);
  }
}

module.exports = new InitRoutes();