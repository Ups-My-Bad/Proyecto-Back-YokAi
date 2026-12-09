import knex from 'knex'; //importa knex para conectarse a la base de datos

const db = knex({ //crea la conexion a la base de datos
    client: 'sqlite3',
    connection: {
        filename: './yokais.db'
    },
    useNullAsDefault: true
});

export default db;