const sql = require('mssql');
const dbConfig = require('../dbConfig');

async function getAuthorById(authorId) {
    let connection;

    try {
        connection = await sql.connect(dbConfig);

        const request = connection.request();
        request.input('id', authorId);

        const result = await request.query(
            'SELECT AuthorID, Name FROM Author WHERE AuthorID = @id'
        );

        return result.recordset[0] || null;

    } finally {
        if (connection) await connection.close();
    }
}
async function createAuthor(id, name) {
    let connection;

    try {
        connection = await sql.connect(dbConfig);

        const request = connection.request();
        request.input('id', id);
        request.input('name', name);

        const result = await request.query(
            'INSERT INTO Author (AuthorID, Name) OUTPUT INSERTED.* VALUES (@id, @name)'
        );

        return result.recordset[0];

    } finally {
        if (connection) await connection.close();
    }
}
async function updateAuthor(id, name) {
    let connection;

    try {
        connection = await sql.connect(dbConfig);

        const request = connection.request();
        request.input('id', id);
        request.input('name', name);

        const result = await request.query(
            'UPDATE Author SET Name = @name WHERE AuthorID = @id'
        );

        return result.rowsAffected[0] > 0;

    } finally {
        if (connection) await connection.close();
    }
}
async function deleteAuthor(id) {
    let connection;

    try {
        connection = await sql.connect(dbConfig);

        const request = connection.request();
        request.input('id', id);

        const result = await request.query(
            'DELETE FROM Author WHERE AuthorID = @id'
        );

        return result.rowsAffected[0] > 0;

    } finally {
        if (connection) await connection.close();
    }
}
module.exports = {
    getAuthorById,
    createAuthor,
    updateAuthor,
    deleteAuthor
};

