const fs = require('fs');
const path = require('path');
require("dotenv").config();

const Client = require("./connect");

const sqlPath = path.join(__dirname, 'setup.sql');
const sql = fs.readFileSync(sqlPath).toString();

Client.query(sql)
    .then(data => console.log("Set-up complete."))
    .catch(error => console.log(error));

Client.end();