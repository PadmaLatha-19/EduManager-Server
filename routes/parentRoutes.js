const express = require('express');
const router = express.Router();

const {
    createParent,
    getParents,
    getParentById,
    updateParent,
    deleteParent
} = require('../controllers/parentController');

router.post('/', createParent);
router.get('/', getParents);
router.get('/:id', getParentById);
router.put('/:id', updateParent);
router.delete('/:id', deleteParent);

module.exports = router;