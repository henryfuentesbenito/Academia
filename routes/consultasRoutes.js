const router = require("express").Router();

const {
    getProfesoresPorEdad,
    getProfesoresPorRangoEdad,
    getTopMatriculados,
    getAlumnoCurso,
    getProfesorCursoEspecialidad,
    getTotalPorCurso,
    getCursosConMinimo
} = require("../controllers/consultasController");

router.get("/profesores/por-edad", getProfesoresPorEdad);

router.get("/profesores/rango", getProfesoresPorRangoEdad);

router.get("/cursos/top-matriculados", getTopMatriculados);

router.get("/matriculas/alumno-curso", getAlumnoCurso);

router.get("/profesores/curso-especialidad", getProfesorCursoEspecialidad);

router.get("/matriculas/total-por-curso", getTotalPorCurso);

router.get("/matriculas/cursos-con-minimo", getCursosConMinimo);

module.exports = router;