import express from 'express'; //usamos el import, segun la wiki de santi.
import cors from 'cors';


const app = express();
app.use(express.json());
app.use(cors());

const Yokais = {
    'Jibanyan': {
        Nombre: 'Jibanyan',
        Tribu: 'Guapa',
        Rango: 'D',
        FechaAnadido: '03-12-2026',
        Animaximum: 'Patitas Furiosas',
        Numero: '093',
        Altura: '0.70 m',
        Legendario: 'false',
    
    }
};

app.get('/Yokais', (req, res) => {
    return res.status(200).json(Yokais);
});

app.get('/Yokais/:Yokai', (req, res) => { //intentar conseguir o buscar un cierto yoaki y no lo encuentra;
    const Yokai = req.params.Yokai;
    if (Yokais[Yokai] === undefined) {
        return res.status(404).json({
            error: 'No se ha podido encontrar el Yokai'
        });
    }
    return res.status(200).json(Yokais[Yokai]);
});
//Añadir un nuevo yoaki, con el metodo post, y si no se pone el nombre, que de error.
app.post('/Yokais', (req, res) => {
    const Nombre = req.body.Nombre;
    const Tribu = req.body.Tribu;
    const Rango = req.body.Rango;
    const FechaAnadido = req.body.FechaAnadido;
    const Animaximum = req.body.Animaximum;
    const Numero = req.body.Numero;
    const Altura = req.body.Altura;
    const Legendario = req.body.Legendario;

    if (Nombre === undefined || Nombre === '') {
        return res.status(400).json({
            error: 'El nombre es obligatorio'
        });
    }
    
    Yokais[Nombre] = {
        Nombre: Nombre,
        Tribu: Tribu,
        Rango: Rango,
        FechaAnadido: FechaAnadido,
        Animaximum: Animaximum,
        Numero: Numero,
        Altura:Altura,
        Legendario:Legendario,
        
    };
    console.log(Yokais);
    res.status(201).json(Yokais[Nombre]);
});
//Actualizar un yoaki, con el metodo put, y si no se pone el nombre, que de error.
app.put('/Yokais/:Yokai', (req, res) => {
    const Yokai = req.params.Yokai;
    if (Yokais[Yokai] === undefined) {
        return res.status(404).json({
            error: 'No se ha podido encontrar el Yokai'
        });
    }

    const Nombre = req.body.Nombre;
    const Tribu = req.body.Tribu;
    const Rango = req.body.Rango;
    const FechaAnadido = req.body.FechaAnadido;
    const Animaximum = req.body.Animaximum;
    const Numero = req.body.Numero;
    const Altura = req.body.Altura;
    const Legendario = req.body.Legendario;

    if (Nombre === undefined || Nombre === '') {
        return res.status(400).json({
            error: 'El nombre es obligatorio'
        });
    }

    delete Yokais[Yokai];

    Yokais[Nombre] = {
        Nombre: Nombre,
        Tribu: Tribu,
        Rango: Rango,
        FechaAnadido: FechaAnadido,
        Animaximum: Animaximum,
        Numero: Numero,
        Altura: Altura,
        Legendario: Legendario
    };

    return res.status(200).json(Yokais[Nombre]);
});
//eliminar un yoaki, con el metodo delete, y si no se pone el nombre, que de error.
app.delete('/Yokais/:Yokai', (req, res) => {
    const Yokai = req.params.Yokai;
    if (Yokais[Yokai] === undefined) {
        return res.status(404).json({
            error: 'No se ha podido encontrar el Yokai'
        });
    }

    delete Yokais[Yokai];
    return res.status(204).end();
});

app.listen(8080, () => {
    console.log('Servidor iniciado en el puerto 8080');
});

