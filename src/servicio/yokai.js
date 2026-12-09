import db from '../config/db.js'; //importa la conexion a la base de datos

export const getAll = () => db('Yokais').select('*'); //selecciona todos los registros de la tabla Yokais

export const getByName = (Nombre) => db('Yokais').where({ Nombre }).first(); //selecciona el primer registro de la tabla Yokais donde el Nombre sea igual al parametro Nombre

export const create = (YokaiData) => db('Yokais').insert(YokaiData); //inserta un nuevo registro en la tabla Yokais con los datos del parametro YokaiData

export const updateByName = (Nombre, YokaiData) => db('Yokais').where({ Nombre }).update(YokaiData); //actualiza el registro de la tabla Yokais donde el Nombre sea igual al parametro Nombre con los datos del parametro YokaiData

export const removeByName = (Nombre) => db('Yokais').del().where({ Nombre }); //elimina el registro de la tabla Yokais donde el Nombre sea igual al parametro Nombre