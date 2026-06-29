const express = require('express');
const mysql = require('mysql2');

const app = express();

// Create MySQL connection
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'Indian@2040',
  database: 'mydb1'
});

// Connect to MySQL
connection.connect((err) => {
  if (err) {
    console.log('Database connection failed:', err);
    return;
  }
  console.log('Connected to MySQL database!');
});

app.get('/', (req, res) => {
  res.send('Express and MySQL are connected!');
});

app.listen(3000, () => {
  console.log('Server running on port 3000');
});