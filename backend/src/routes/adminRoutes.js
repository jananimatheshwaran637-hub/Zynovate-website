const router = require('express').Router();
const { authenticateToken, requireRole } = require('../middleware/auth');
const { imageUpload, videoUpload, promoMediaUpload } = require('../middleware/upload');

const dashboardController = require('../controllers/dashboardController');
const courseController = require('../controllers/courseController');
const serviceController = require('../controllers/serviceController');
const projectController = require('../controllers/projectController');
const achievementController = require('../controllers/achievementController');
const enquiryController = require('../controllers/enquiryController');
const settingsController = require('../controllers/settingsController');
const videoController = require('../controllers/videoController');

router.use(authenticateToken, requireRole('super_admin', 'admin'));

// Dashboard Overview
router.get('/overview', dashboardController.getOverview);

// Courses CRUD
router.get('/courses', courseController.list);
router.post('/courses', imageUpload.single('icon'), courseController.create);
router.put('/courses/:id', imageUpload.single('icon'), courseController.update);
router.delete('/courses/:id', courseController.remove);

// Services CRUD
router.get('/services', serviceController.list);
router.post('/services', imageUpload.single('icon'), serviceController.create);
router.put('/services/:id', imageUpload.single('icon'), serviceController.update);
router.delete('/services/:id', serviceController.remove);

// Projects CRUD
router.get('/projects', projectController.list);
router.post('/projects', imageUpload.single('image'), projectController.create);
router.put('/projects/:id', imageUpload.single('image'), projectController.update);
router.delete('/projects/:id', projectController.remove);

// Achievements & Student Statistics
router.get('/achievements', achievementController.list);
router.post('/achievements', achievementController.create);
router.put('/achievements/:id', achievementController.update);
router.delete('/achievements/:id', achievementController.remove);

// Promotional Videos Showcase CRUD
const promoFields = promoMediaUpload.fields([
  { name: 'video', maxCount: 1 },
  { name: 'thumbnail', maxCount: 1 },
]);
router.get('/videos', videoController.listAdmin);
router.post('/videos', promoFields, videoController.create);
router.put('/videos/:id', promoFields, videoController.update);
router.delete('/videos/:id', videoController.remove);

// Separate Enquiry Management + CSV Export
router.get('/enquiries/service', enquiryController.listServiceEnquiries);
router.patch('/enquiries/service/:id/status', enquiryController.updateServiceStatus);
router.get('/enquiries/service/export', enquiryController.exportServiceCsv);

router.get('/enquiries/course', enquiryController.listCourseEnquiries);
router.patch('/enquiries/course/:id/status', enquiryController.updateCourseStatus);
router.get('/enquiries/course/export', enquiryController.exportCourseCsv);

// Website Settings & Media Uploads
router.get('/settings', settingsController.getAll);
router.put('/settings', settingsController.bulkUpdate);
router.post('/media/video', videoUpload.single('video'), settingsController.uploadTrainingVideo);
router.post('/media/image', imageUpload.single('image'), settingsController.uploadImageAsset);

module.exports = router;
