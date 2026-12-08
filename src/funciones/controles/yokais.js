import * as yokaiService from '../../servicio/yokai.js';

export async function getYokais(req, res) {
    const rows = await yokaiService.getAll();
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
            Legendario: String(row.Legendario)
        };
    }

    return res.status(200).json(Yokais);
}

export async function getYokai(req, res) {
    const Yokai = req.params.Yokai;
    const row = await yokaiService.getByName(Yokai);

    if (!row) {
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
        Legendario: String(row.Legendario)
    });
}

export async function createYokai(req, res) {
    const Nombre = req.body.Nombre;
    const Tribu = req.body.Tribu;
    const Rango = req.body.Rango;
    const FechaAnadido = req.body.FechaAnadido;
    const Animaximum = req.body.Animaximum;
    const Numero = req.body.Numero;
    const Altura = req.body.Altura;
    const Legendario = String(req.body.Legendario);

    if (Nombre === undefined || Nombre === '') {
        return res.status(400).json({
            error: 'El nombre es obligatorio'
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
        Legendario: Legendario
    };

    await yokaiService.create(nuevoYokai);
    return res.status(201).json(nuevoYokai);
}

export async function updateYokai(req, res) {
    const Yokai = req.params.Yokai;
    const existe = await yokaiService.getByName(Yokai);

    if (!existe) {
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

    if (Nombre === undefined || Nombre === '') {
        return res.status(400).json({
            error: 'El nombre es obligatorio'
        });
    }

    const yokaiActualizado = {
        Nombre: Nombre,
        Tribu: Tribu,
        Rango: Rango,
        FechaAnadido: FechaAnadido,
        Animaximum: Animaximum,
        Numero: Numero,
        Altura: Altura,
        Legendario: Legendario
    };

    await yokaiService.updateByName(Yokai, yokaiActualizado);
    return res.status(200).json(yokaiActualizado);
}

export async function deleteYokai(req, res) {
    const Yokai = req.params.Yokai;
    const deleted = await yokaiService.removeByName(Yokai);

    if (deleted === 0) {
        return res.status(404).json({
            error: 'No se ha podido encontrar el Yokai'
        });
    }

    return res.status(204).end();
}