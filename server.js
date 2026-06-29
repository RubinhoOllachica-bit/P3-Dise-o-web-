const express = require("express");
const cors = require("cors");
const conexion = require("./conexion");

const app = express();

app.use(cors());
app.use(express.json());


// LISTAR ESTUDIANTES

app.get("/api/estudiantes", (req,res)=>{

    conexion.query(
        "SELECT * FROM estudiantes",
        (error,resultado)=>{

            if(error) return res.status(500).json(error);

            res.json(resultado);
        }
    );

});


// REGISTRAR ESTUDIANTE

app.post("/api/estudiantes",(req,res)=>{

    const datos = req.body;

    conexion.query(
        "INSERT INTO estudiantes SET ?",
        datos,
        (error,resultado)=>{

            if(error) return res.status(500).json(error);

            res.json({
                mensaje:"Estudiante registrado"
            });
        }
    );
});


// ELIMINAR ESTUDIANTE

app.delete("/api/estudiantes/:id",(req,res)=>{

    conexion.query(
        "DELETE FROM estudiantes WHERE id=?",
        [req.params.id],
        (error)=>{

            if(error) return res.status(500).json(error);

            res.json({
                mensaje:"Estudiante eliminado"
            });
        }
    );
});


// ================= CURSOS =================


// LISTAR CURSOS

app.get("/api/cursos",(req,res)=>{

    conexion.query(
        "SELECT * FROM cursos",
        (error,resultado)=>{

            if(error) return res.status(500).json(error);

            res.json(resultado);
        }
    );
});


// REGISTRAR CURSO

app.post("/api/cursos",(req,res)=>{

    conexion.query(
        "INSERT INTO cursos SET ?",
        req.body,
        (error)=>{

            if(error) return res.status(500).json(error);

            res.json({
                mensaje:"Curso registrado"
            });
        }
    );
});


// ELIMINAR CURSO

app.delete("/api/cursos/:id",(req,res)=>{

    conexion.query(
        "DELETE FROM cursos WHERE id=?",
        [req.params.id],
        (error)=>{

            if(error) return res.status(500).json(error);

            res.json({
                mensaje:"Curso eliminado"
            });
        }
    );
});

app.listen(3000,()=>{
    console.log("Servidor en puerto 3000");
});