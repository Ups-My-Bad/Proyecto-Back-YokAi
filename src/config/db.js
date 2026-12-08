import knex from 'knex';

const db = knex({
    client: 'sqlite3',
    connection: {
        filename: './yokais.db'
    },
    useNullAsDefault: true
});

export default db;