import * as yokaiService from '../../servicio/yokai.js';

// Se añadió "contenido" 

// Exprime los errores de las funciones async para que Express
// responda con un 500 en vez de matar el proceso
const manejarError = (fn) => (req, res) => {
    fn(req, res).catch((err) => {
        console.error('Error en la petición:', err.message);
        res.status(500).json({
            error: 'Error interno del servidor'
        });
    });
};

export const getYokais = manejarError(async (req, res) => { //maneja la peticion de obtener todos los yokais
    const rows = await yokaiService.getAll(); //obtiene todos los yokais de la base de datos
    const Yokais = {};

    for (const row of rows) {
        Yokais[row.Nombre] = {
            Nombre: row.Nombre,
            Tribu: row.Tribu,
            Rango: row.Rango,
            FechaAnadido: row.FechaAnadido,
            Animaximum: row.Animaximum,
            Numero: row.Numero,
            Altura: row.Altura,
            Legendario: String(row.Legendario),
            Cantidad: row.Numero
        };
    }

    return res.status(200).json(Yokais);
});

export const getYokai = manejarError(async (req, res) => { //maneja la peticion de obtener un yokai por su nombre
    const Yokai = req.params.Yokai;
    const row = await yokaiService.getByName(Yokai);//obtiene el yokai de la base de datos por su nombre

    if (!row) {//si no existe el yokai, devuelve un error 404
        return res.status(404).json({
            error: 'No se ha podido encontrar el Yokai'
        });
    }

    return res.status(200).json({
        Nombre: row.Nombre,
        Tribu: row.Tribu,
        Rango: row.Rango,
        FechaAnadido: row.FechaAnadido,
        Animaximum: row.Animaximum,
        Numero: row.Numero,
        Altura: row.Altura,
        Legendario: String(row.Legendario),
        Cantidad: row.Numero
    });
});

export const createYokai = manejarError(async (req, res) => { //maneja la peticion de crear un nuevo yokai
    const Nombre = req.body.Nombre;
    const Tribu = req.body.Tribu;
    const Rango = req.body.Rango;
    const FechaAnadido = req.body.FechaAnadido;
    const Animaximum = req.body.Animaximum;
    const Numero = req.body.Numero;
    const Altura = req.body.Altura;
    const Legendario = String(req.body.Legendario);
    const Cantidad = req.body.Numero;

    if (Nombre === undefined || Nombre === '') { //si el nombre es undefined o vacio, devuelve un error 400
        return res.status(400).json({
            error: 'El nombre es obligatorio'
        });
    }

    if (Cantidad === undefined || Cantidad === '') { 
        return res.status(400).json({
            error: 'La cantidad es obligatoria'
        });
    }

    const yaExiste = await yokaiService.getByName(Nombre); //comprueba si ya existe un yokai con el mismo nombre
    if (yaExiste) {
        return res.status(409).json({
            error: 'Ese Yokai ya existe'
        });
    }

    const nuevoYokai = {
        Nombre: Nombre,
        Tribu: Tribu,
        Rango: Rango,
        FechaAnadido: FechaAnadido,
        Animaximum: Animaximum,
        Numero: Numero,
        Altura: Altura,
        Legendario: Legendario,
        Cantidad: Cantidad
    };

    await yokaiService.create(nuevoYokai); //inserta el nuevo yokai en la base de datos
    return res.status(201).json(nuevoYokai);
});

export const updateYokai = manejarError(async (req, res) => { //maneja la peticion de actualizar un yokai
    const Yokai = req.params.Yokai;
    const existe = await yokaiService.getByName(Yokai);

    if (!existe) { //si no existe el yokai, devuelve un error 404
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
    const Legendario = String(req.body.Legendario);
    const Cantidad = req.body.Numero;

    if (Nombre === undefined || Nombre === '') { //si el nombre es undefined o vacio, devuelve un error 400
        return res.status(400).json({
            error: 'El nombre es obligatorio'
        });
    }

    if (Cantidad === undefined || Cantidad === '') { 
        return res.status(400).json({
            error: 'La cantidad es obligatoria'
        });
    }

    // Si se cambia el nombre, el nuevo nombre no puede ser el de otro Yokai
    if (Nombre !== Yokai) { //si el nombre es diferente al nombre del yokai, comprueba si ya existe otro yokai con ese nombre
        const destino = await yokaiService.getByName(Nombre); //si ya existe otro yokai con ese nombre, devuelve un error 409
        if (destino) {
            return res.status(409).json({
                error: 'Ya existe otro Yokai con ese nombre'
            });
        }
    }

    const yokaiActualizado = {
        Nombre: Nombre,
        Tribu: Tribu,
        Rango: Rango,
        FechaAnadido: FechaAnadido,
        Animaximum: Animaximum,
        Numero: Numero,
        Altura: Altura,
        Legendario: Legendario,
        Cantidad: Cantidad
    };

    await yokaiService.updateByName(Yokai, yokaiActualizado); //actualiza el yokai con los datos del cuerpo de la peticion
    return res.status(200).json(yokaiActualizado); //devuelve el yokai actualizado
});

export const deleteYokai = manejarError(async (req, res) => {
    const Yokai = req.params.Yokai;
    const deleted = await yokaiService.removeByName(Yokai); //elimina el yokai de la base de datos

    if (deleted === 0) {
        return res.status(404).json({
            error: 'No se ha podido encontrar el Yokai'
        });
    }

    return res.status(204).end();
});
