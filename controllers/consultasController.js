const Consulta = require("../models/Consulta");

const getProfesoresPorEdad = async (req, res) => {
    try {

        const { edad } = req.query;

        if (!edad) {
            return res.status(400).json({
                mensaje: "Debe indicar una edad"
            });
        }

        const resultado = await Consulta.profesoresPorEdad(edad);

        res.json(resultado.rows);

    } catch (error) {
        res.status(500).json({
            mensaje: error.message
        });
    }
};

const getProfesoresPorRangoEdad = async (req, res) => {
    try {

        const { min, max } = req.query;

        if (!min || !max) {
            return res.status(400).json({
                mensaje: "Debe indicar min y max"
            });
        }

        const resultado =
            await Consulta.profesoresPorRangoEdad(min, max);

        res.json(resultado.rows);

    } catch (error) {
        res.status(500).json({
            mensaje: error.message
        });
    }
};

const getTopMatriculados = async (req, res) => {
    try {

        const resultado =
            await Consulta.topMatriculados();

        res.json(resultado.rows);

    } catch (error) {

        res.status(500).json({
            mensaje: error.message
        });

    }
};

const getAlumnoCurso = async (req, res) => {
    try {

        const resultado =
            await Consulta.alumnoCurso();

        res.json(resultado.rows);

    } catch (error) {

        res.status(500).json({
            mensaje: error.message
        });

    }
};

const getProfesorCursoEspecialidad = async (req, res) => {
    try {

        const resultado =
            await Consulta.profesorCursoEspecialidad();

        res.json(resultado.rows);

    } catch (error) {

        res.status(500).json({
            mensaje: error.message
        });

    }
};

const getTotalPorCurso = async (req, res) => {
    try {

        const resultado =
            await Consulta.totalPorCurso();

        res.json(resultado.rows);

    } catch (error) {

        res.status(500).json({
            mensaje: error.message
        });

    }
};

const getCursosConMinimo = async (req, res) => {
    try {

        const { min } = req.query;

        if (!min) {
            return res.status(400).json({
                mensaje: "Debe indicar el parámetro min"
            });
        }

        const resultado =
            await Consulta.cursosConMinimo(min);

        res.json(resultado.rows);

    } catch (error) {

        res.status(500).json({
            mensaje: error.message
        });

    }
};

module.exports = {
    getProfesoresPorEdad,
    getProfesoresPorRangoEdad,
    getTopMatriculados,
    getAlumnoCurso,
    getProfesorCursoEspecialidad,
    getTotalPorCurso,
    getCursosConMinimo
};