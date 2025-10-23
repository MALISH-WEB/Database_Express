const mysql = require("mysql2/promise");

const pool = mysql.createPool({
   host: '127.0.0.1',
   port: 3306,
   user: 'root',
   password: 'root',
   database: 'bsit', 
});

pool.getConnection().then((message) => {
    console.log("Connected Successfully");
})
.catch((err) =>{
    console.log("ERROR!!!: " + err.message);
});

module.exports = pool;


/// Run the code using Node db.js