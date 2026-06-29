const mysql = require("mysql2");

const conexion = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "universidad"
});

conexion.connect((error) => {

    if(error){
        console.log("Error de conexión:", error);
        return;
    }

    console.log("MySQL conectado");
});

module.exports = conexion;