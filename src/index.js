const express = require("express");
const cors = require("cors");
const app = express();
const { connect } = require("./config/connectMySQL");
const { connectSQLServer } = require("./config/connectSQLServer");
require("dotenv").config();
const routes = require("./routes/initRoute.route");
const port = process.env.PORT || 8080;

app.use(express.urlencoded({
    extended: false
}))
app.use(express.json());

app.use(cors({
    origin: '*',
    methods: ["GET", "POST", "PUT", "DELETE"]
}))
connect();
connectSQLServer();

routes.init(app);
app.listen(port, () => {
    console.log('App listening on port ', port);
})