const db = require('../config/db');

const Evento = {

    getAll: (callback) => {
        const sql = 'SELECT * FROM eventos1';
        db.query(sql, callback);
    },

    create: (data, callback) => {
        const sql = `
            INSERT INTO eventos1 (nombre, fecha, descripcion)
            VALUES (?, ?, ?)
        `;

        db.query(
            sql,
            [data.nombre, data.fecha, data.descripcion],
            callback
        );
    },

    update: (id, data, callback) => {
        const sql = `
            UPDATE eventos1
            SET nombre = ?, fecha = ?, descripcion = ?
            WHERE id = ?
        `;

        db.query(
            sql,
            [data.nombre, data.fecha, data.descripcion, id],
            callback
        );
    },

    delete: (id, callback) => {
        const sql = 'DELETE FROM eventos1 WHERE id = ?';
        db.query(sql, [id], callback);
    }

};

module.exports = Evento;