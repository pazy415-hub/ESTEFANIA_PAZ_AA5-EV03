const Evento = require('../models/evento.model');

exports.getEventos = (req, res) => {
    Evento.getAll((err, results) => {
        if (err) return res.status(500).send(err);
        res.json(results);
    });
};

exports.createEvento = (req, res) => {
    Evento.create(req.body, (err) => {
        if (err) return res.status(500).send(err);
        res.json({ mensaje: "Evento creado" });
    });
};

exports.updateEvento = (req, res) => {
    Evento.update(req.params.id, req.body, (err) => {
        if (err) return res.status(500).send(err);
        res.json({ mensaje: "Evento actualizado" });
    });
};

exports.deleteEvento = (req, res) => {
    Evento.delete(req.params.id, (err) => {
        if (err) return res.status(500).send(err);
        res.json({ mensaje: "Evento eliminado" });
    });
};