const mysql = require('mysql2');

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '3127',
    database: 'showpass'
});

connection.connect((err) => {
    if (err) {
        console.log('❌ Error de conexión a la base de datos:', err);
    } else {
        console.log('✅ Conexión exitosa a MySQL');
    }
});

module.exports = connection;