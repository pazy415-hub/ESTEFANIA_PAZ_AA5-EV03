const Usuario = require('../models/usuario.model');

exports.registro = (req, res) => {

    Usuario.create(req.body, (err) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json({
            mensaje: 'Usuario registrado'
        });
    });
};

exports.login = (req, res) => {

    const { correo, password } = req.body;

    Usuario.login(correo, password, (err, results) => {

        if (err) {
            return res.status(500).json(err);
        }

        if (results.length > 0) {

            res.json({
                mensaje: 'Login exitoso'
            });

        } else {

            res.status(401).json({
                mensaje: 'Credenciales incorrectas'
            });
        }
    });
};