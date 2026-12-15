const router = require('express').Router();
const publicController = require('../controllers/publicController');
const videoController = require('../controllers/videoController');

router.get('/bootstrap', publicController.getSiteBootstrap);
router.get('/videos', videoController.listPublic);

module.exports = router;
