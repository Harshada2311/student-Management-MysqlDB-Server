const mysql = require('mysql2/promise');

const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password:'tiger',
    database: 'Studentdb'
});
module.exports = pool;