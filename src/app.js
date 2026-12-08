import express from 'express';
import cors from 'cors';
import fs from 'fs';
import db from './configuration/database.js';
import yokaisRoute from './route/yokais.js';

const app = express();
app.use(express.json());
app.use(cors());

await db.raw(fs.readFileSync('./db.sql', 'utf8'));

app.use('/Yokais', yokaisRoute);

app.listen(8080, () => {
    console.log('Servidor iniciado en el puerto 8080');
});
