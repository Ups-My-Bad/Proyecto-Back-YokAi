import { Router } from 'express';
import {    //importa las funciones de control de yokais
    getYokais,
    getYokai,
    createYokai,
    updateYokai,
    deleteYokai
} from '../funciones/controles/yokais.js';

const router = Router(); //crea un router para manejar las rutas de yokais

router.get('/', getYokais); //maneja la peticion de obtener todos los yokais
router.get('/:Yokai', getYokai); //maneja la peticion de obtener un yokai por su nombre
router.post('/', createYokai);//maneja la peticion de crear un nuevo yokai
router.put('/:Yokai', updateYokai);// maneja la peticion de actualizar un yokai por su nombre
router.delete('/:Yokai', deleteYokai);//maneja la peticion de eliminar un yokai por su nombre

export default router;