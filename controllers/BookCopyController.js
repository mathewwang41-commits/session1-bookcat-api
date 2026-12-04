const bookCopyModel = require('../models/bookCopyModel.js');
const Joi = require('joi');
async function getCopy(req, res) {
    try {
        const { isbn, copyNo } = req.params;

        const copy = await bookCopyModel.getCopy(isbn, copyNo);

        if (copy === null) {
            return res.status(404).json({ error: 'Not found' });
        }

        res.status(200).json(copy);

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database error' });
    }
}
async function rentCopy(req, res) {
        const { error, value } = copySchema.validate(req.params);
        
    if (error) {
        return res.status(400).json({ error: error.details[0].message });
    }

    const isbn = value.isbn;
    const copyNo = value.copyNo;
    try {
            const available = await bookCopyModel.checkAvailable(isbn, copyNo);

        if (available === null) {
            return res.status(404).json({ error: 'Not found' });
        }

        if (available === false) {
            return res.status(409).json({ error: 'Copy is already rented' });
        }

        await bookCopyModel.markRented(isbn, copyNo);

        res.status(200).json({
            ISBN: isbn,
            copyNo: copyNo,
            Status: 'M'
        });
        
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
        
}
}
async function returnCopy(req, res) {
    const { error, value } = copySchema.validate(req.params);

    if (error) {
        return res.status(400).json({
            error: error.details[0].message
        });
    }

    try {
        const available = await bookCopyModel.checkAvailable(
            value.isbn, value.copyNo
        );

        if (available === null) {
            return res.status(404).json({ error: 'Not found' });
        }

        if (available === true) {
            return res.status(409).json({
                error: 'Copy is not rented'
            });
        }

        await bookCopyModel.markReturned(value.isbn, value.copyNo);

        res.status(200).json({
            ISBN: value.isbn,
            copyNo: value.copyNo,
            Status: 'D'
        });

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
}
const copySchema = Joi.object({
    isbn: Joi.string().length(10).required(),
    copyNo: Joi.number().integer().min(1).required()
});
async function updateRate(req, res) {
    try {
        const isbn = req.params.isbn;
        const copyNo = req.params.copyNo;
        const rentalRate = req.body.rentalRate;

        const copy = await bookCopyModel.updateRate(
            isbn, copyNo, rentalRate
        );

        if (copy === null) {
            return res.status(404).json({ error: 'Not found' });
        }

        res.status(200).json(copy);

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database error' });
    }
}
async function deleteCopy(req, res) {
    try {
        const isbn = req.params.isbn;
        const copyNo = req.params.copyNo;

        const deleted = await bookCopyModel.deleteCopy(isbn, copyNo);

        if (deleted === false) {
            return res.status(404).json({ error: 'Not found' });
        }

        res.status(204).send();

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database error' });
    }
}
module.exports = {
    getCopy,
    rentCopy,
    returnCopy,
    updateRate,
    deleteCopy
};