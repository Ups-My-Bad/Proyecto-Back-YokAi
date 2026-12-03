const express from 'express'
const cors from 'cors',

const app = express();
app.use(express.json());
app.use(cors());

const Yokais = {
    'Jibanyan': {
        nombre: 'Jibanyan',
        tribu: 'Guapa',
        rango: 'D',
        comida: 'chocobarritas',
        descripcion: 'Jibanyan es un yokai gato que lucha contra los camiones y es muy valiente.'
    }
    
};
app.get('/yokais', (req, res) => {
    res.json(Yokais);
});

app.get('/yokais/:yokai', (req, res) => {
    const yokai = req.params.yokai;
    res.json(Yokais[yokai]);
});

app.post('/yokais', (req, res) => {
    const nombre = req.body.nombre;
    const tribu = req.body.tribu;
    const rango = req.body.rango;
    const comida = req.body.comida;
    
    Yokais[nombre] = {
        nombre: nombre,
        tribu:tribu,
        rango:rango,
        comida:comida,
        descripcion: req.body.descripcion
    };
    console.log(Yokais);
    res.status(201).json({message: 'Yokai agregado correctamente'});
});

app.listen(8080, () => {
    console.log('Servidor iniciado en el puerto 8080');
});