import db from '../configuration/database.js';

export const getAll = () => db('Yokais').select('*');

export const getByName = (Nombre) => db('Yokais').where({ Nombre }).first();

export const create = (YokaiData) => db('Yokais').insert(YokaiData);

export const updateByName = (Nombre, YokaiData) => db('Yokais').where({ Nombre }).update(YokaiData);

export const removeByName = (Nombre) => db('Yokais').del().where({ Nombre });