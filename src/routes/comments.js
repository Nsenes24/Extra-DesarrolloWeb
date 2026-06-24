const express = require('express');
const router = express.Router();
const commentsController = require('../controllers/commentsController');
const auth = require('../middleware/auth');

router.use(auth);
router.post('/', commentsController.create);
router.get('/', commentsController.list);
router.get('/:id', commentsController.get);
router.put('/:id', commentsController.update);
router.delete('/:id', commentsController.remove);

module.exports = router;
