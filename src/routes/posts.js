const express = require('express');
const router = express.Router();
const postsController = require('../controllers/postsController');
const auth = require('../middleware/auth');

router.use(auth);
router.post('/', postsController.create);
router.get('/', postsController.list);
router.get('/:id', postsController.get);
router.put('/:id', postsController.update);
router.delete('/:id', postsController.remove);

module.exports = router;
