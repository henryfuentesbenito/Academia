const pool = require("../config/db");

const Consulta = {

    profesoresPorEdad: (edad) =>
        pool.query(
            `
            SELECT p.*, e.nombre AS especialidad
            FROM profesores p
            LEFT JOIN especialidad e
                ON p.especialidad_id = e.especialidad_id
            WHERE p.edad = $1
            ORDER BY p.profesor_id
            `,
            [edad]
        ),

    profesoresPorRangoEdad: (min, max) =>
        pool.query(
            `
            SELECT p.*, e.nombre AS especialidad
            FROM profesores p
            LEFT JOIN especialidad e
                ON p.especialidad_id = e.especialidad_id
            WHERE p.edad >= $1
            AND p.edad <= $2
            ORDER BY p.profesor_id
            `,
            [min, max]
        ),

    topMatriculados: () =>
        pool.query(
            `
        SELECT c.curso_id, c.nombre, COUNT(m.matricula_id) AS total_matriculas
        FROM curso c
        LEFT JOIN matriculas m
            ON c.curso_id = m.curso_id
        GROUP BY c.curso_id, c.nombre
        HAVING COUNT(m.matricula_id) = (
            SELECT MAX(total)
            FROM (
                SELECT COUNT(*) AS total
                FROM matriculas
                GROUP BY curso_id
            ) subconsulta
        )
        `
        ),

    alumnoCurso: () =>
        pool.query(
            `
        SELECT a.nombre AS alumno, c.nombre AS curso
        FROM matriculas m
        INNER JOIN alumnos a
            ON m.alumno_id = a.alumno_id
        INNER JOIN curso c
            ON m.curso_id = c.curso_id
        ORDER BY a.nombre
        `
        ),

    profesorCursoEspecialidad: () =>
        pool.query(
            `
        SELECT p.nombre AS profesor, c.nombre AS curso, e.nombre AS especialidad
        FROM profesores p
        INNER JOIN curso c
            ON p.profesor_id = c.profesor_id
        INNER JOIN especialidad e
            ON p.especialidad_id = e.especialidad_id
        ORDER BY p.profesor_id
        `
        ),

    totalPorCurso: () =>
        pool.query(
            `
        SELECT c.nombre AS curso, COUNT(m.alumno_id) AS total_alumnos
        FROM curso c
        INNER JOIN matriculas m
            ON c.curso_id = m.curso_id
        GROUP BY c.curso_id, c.nombre
        ORDER BY c.curso_id
        `
        ),

    cursosConMinimo: (min) =>
        pool.query(
            `
        SELECT c.nombre AS curso, COUNT(m.alumno_id) AS total_alumnos
        FROM curso c
        INNER JOIN matriculas m
            ON c.curso_id = m.curso_id
        GROUP BY c.curso_id, c.nombre
        HAVING COUNT(m.alumno_id) >= $1
        ORDER BY total_alumnos DESC
        `,
            [min]
        ),

};

module.exports = Consulta;