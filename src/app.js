import express from 'express'; //crea la app
import fs from 'fs'; //permite leer el archivo db.sql
import db from './config/db.js'; //importa la conexion a la base de datos
import yokaisRoute from './ruta/yokais.js'; //importa la ruta de yokais

const app = express(); //crea la app
app.use(express.json()); //permite que la app (post,put,get) reciba datos en formato JSON


const seedSql = fs.readFileSync('./src/db.sql', 'utf8'); //lee el archivo db.sql y lo guarda en la variable seedSql
for (const statement of seedSql.split(';').map(s => s.trim()).filter(Boolean)) { 
    await db.raw(statement); //ejecuta cada sentencia SQL en la base de datos
}

app.use('/Yokais', yokaisRoute); //usa la ruta de yokais

app.listen(8080, () => { //inicia el servidor en el puerto 8080
    console.log('Servidor iniciado en el puerto 8080'); //inicia el servidor en el puerto 8080
});
