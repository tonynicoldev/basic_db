const express = require('express');
const app = express();
const mysql = require('mysql2');    // V2 as using the new authentication in MySql
const PORT = 3000

let conStr = {
  host: 'localhost',
  user: 'root',
  password: 'root',
  database: 'people_db',
}

const db = mysql.createConnection(conStr);

db.connect((err) => {
  if (err) {
    console.log(`Failed to connect to MySQL database: ${conStr.database}`);
    process.exit(1);
  } else
    console.log(`Connected to MySQL database: ${conStr.database}`);
})

app.get('/people', (req, res) => {
  let sql = `select *  from person`;
  if (req.query.lastName) 
    sql += ` where last_name = '${req.query.lastName}'`;
  
  db.query(sql, (err, results) => {
    if (err) {
      console.log(`Database error: ${err.message}`);
      res.sendStatus(500); // Database error. This shouldn't happen
    } else {
      res.json(results);
    }
  })
})

app.get('/person/:id', (req, res) => {
  const id = Number(req.params.id);
  const sql = `select *  from person where id = ${id}`;
  db.query(sql, (err, results) => {
    if (err) {
      console.log(`Database error: ${err.message}`);
      res.sendStatus(500); // Database error. This shouldn't happen
    } else {
      res.json(results);
    }
  })
})


app.listen(PORT, () => console.log(`Listening on port ${PORT}`));

