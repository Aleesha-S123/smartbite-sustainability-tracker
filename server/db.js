const Pool = require("pg").Pool;

const pool = new Pool({
  user: "postgres",       // Your default postgres username
  password: "5869", // Your postgres password
  host: "localhost",
  port: 5432,
  database: "smartbite_db"
});

module.exports = pool;