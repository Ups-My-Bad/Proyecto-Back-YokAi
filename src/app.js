import express from 'express';
import cors from 'cors';
import fs from 'fs';
import db from './config/db.js';
import yokaisRoute from './ruta/yokais.js';

const app = express();
app.use(express.json());
app.use(cors());

const seedSql = fs.readFileSync('./src/db.sql', 'utf8');
for (const statement of seedSql.split(';').map(s => s.trim()).filter(Boolean)) {
    await db.raw(statement);
}

app.use('/Yokais', yokaisRoute);

app.listen(8080, () => {
    console.log('Servidor iniciado en el puerto 8080');
});
