const db = require('../config/db');

const Usuario = {

    create: (data, callback) => {

        const sql = `
            INSERT INTO usuarios1 (nombre, correo, password)
            VALUES (?, ?, ?)
        `;

        db.query(
            sql,
            [data.nombre, data.correo, data.password],
            callback
        );
    },

    login: (correo, password, callback) => {

        const sql = `
            SELECT * FROM usuarios1
            WHERE correo = ? AND password = ?
        `;

        db.query(sql, [correo, password], callback);
    }

};

module.exports = Usuario;