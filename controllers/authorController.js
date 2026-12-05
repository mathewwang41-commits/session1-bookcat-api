const authorModel = require('../models/authorModel.js');

async function getAuthorById(req, res) {
    const authorId = parseInt(req.params.id);

    if (isNaN(authorId)) {
        return res.status(400).json({ error: 'Invalid author id' });
    }

    try {
        const author = await authorModel.getAuthorById(authorId);

        if (author === null) {
            return res.status(404).json({ error: 'Not found' });
        }

        res.status(200).json(author);

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database error' });
    }
}
async function createAuthor(req, res) {
    const { id, name } = req.body;

    try {
        const author = await authorModel.createAuthor(id, name);

        res.status(201).json(author);

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database error' });
    }
}
async function updateAuthor(req, res) {
    const id = parseInt(req.params.id);
    const { name } = req.body;

    try {
        const updated = await authorModel.updateAuthor(id, name);

        if (!updated) {
            return res.status(404).json({ error: 'Not found' });
        }

        res.status(200).json({ id, name });

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database error' });
    }
}
async function deleteAuthor(req, res) {
    const id = parseInt(req.params.id);

    try {
        const deleted = await authorModel.deleteAuthor(id);

        if (!deleted) {
            return res.status(404).json({ error: 'Not found' });
        }

        res.status(204).send();

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database error' });
    }
}
module.exports = {
    getAuthorById,
    createAuthor,
    updateAuthor,
    deleteAuthor
};