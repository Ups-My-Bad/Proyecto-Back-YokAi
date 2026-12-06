import express from 'express'; //usamos el import, segun la wiki de santi.
import cors from 'cors';
const express = require('express');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

const Yokais = {
    'Jibanyan': {
        nombre: 'Jibanyan',
        tribu: 'Guapa',
        rango: 'D',
        fechaAnadido: '03-12-2026',
        animaximum: 'Patitas Furiosas',
        numero: '093',
        Altura: '0.70 m',
        Lengendario: 'false',
    
    }
};

app.get('/yokais', (req, res) => {
    res.json(Yokais);
});

app.get('/yokais/:yokai', (req, res) => {
    const Yokai = req.params.yokai;
    res.json(Yokais[Yokai]);
});

app.post('/Yokais', (req, res) => {
    const nombre = req.body.nombre;
    const tribu = req.body.tribu;
    const rango = req.body.rango;
    const fechaAnadido = req.body.fechaAnadido;
    const animaximum = req.body.animaximum;
    const numero = req.body.numero;
    const Altura = req.body.Altura;
    const Lengendario = req.body.Lengendario;

    
    Yokais[nombre] = {
        nombre: nombre,
        tribu:tribu,
        rango:rango,
        fechaAnadido:fechaAnadido,
        animaximum:animaximum,
        numero:numero,
        Altura:Altura,
        Lengendario:Lengendario,
        
    };
    console.log(Yokais);
    res.status(201).json({message: 'Yokai agregado correctamente'});
}),

app.listen(8080, () => {
    console.log('Servidor iniciado en el puerto 8080');
});

