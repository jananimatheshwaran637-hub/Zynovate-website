const router = require('express').Router();
const { body } = require('express-validator');
const enquiryController = require('../controllers/enquiryController');
const { enquiryLimiter } = require('../middleware/rateLimit');

const isValidPhone = (value) => {
  const digits = String(value || '').replace(/\D/g, '');
  return digits.length >= 10 && digits.length <= 15;
};

router.post(
  '/service',
  enquiryLimiter,
  [
    body('full_name').trim().isLength({ min: 2, max: 150 }).withMessage('Full Name must be between 2 and 150 characters.'),
    body('company_name').trim().isLength({ min: 2, max: 180 }).withMessage('Company Name must be between 2 and 180 characters.'),
    body('email').trim().isEmail().withMessage('Please enter a valid Email Address.').isLength({ max: 160 }),
    body('whatsapp_number')
      .trim()
      .custom(isValidPhone)
      .withMessage('Please enter a valid WhatsApp Number (10 to 15 digits).'),
    body('service_required').trim().notEmpty().isLength({ max: 160 }).withMessage('Please select a required service.'),
    body('project_description')
      .trim()
      .isLength({ min: 10, max: 3000 })
      .withMessage('Please describe your project (at least 10 characters).'),
    body('required_features').optional({ checkFalsy: true }).trim().isLength({ max: 1000 }),
    body('budget').optional({ checkFalsy: true }).trim().isLength({ max: 120 }),
    body('timeline').optional({ checkFalsy: true }).trim().isLength({ max: 120 }),
    body('reference_website').optional({ checkFalsy: true }).trim().isLength({ max: 255 }),
    body('preferred_contact_method')
      .optional()
      .isIn(['WhatsApp', 'Phone Call', 'Email'])
      .withMessage('Select a valid contact method.'),
  ],
  enquiryController.submitServiceEnquiry
);

router.post(
  '/course',
  enquiryLimiter,
  [
    body('full_name').trim().isLength({ min: 2, max: 150 }).withMessage('Full Name must be between 2 and 150 characters.'),
    body('email').trim().isEmail().withMessage('Please enter a valid Email Address.').isLength({ max: 160 }),
    body('whatsapp_number')
      .trim()
      .custom(isValidPhone)
      .withMessage('Please enter a valid WhatsApp Number (10 to 15 digits).'),
    body('city').trim().isLength({ min: 2, max: 120 }).withMessage('City is required.'),
    body('qualification').trim().isLength({ min: 2, max: 180 }).withMessage('Qualification is required.'),
    body('interested_course').trim().notEmpty().isLength({ max: 160 }).withMessage('Please select an interested course.'),
    body('preferred_learning_mode')
      .isIn(['Online', 'Offline', 'Hybrid'])
      .withMessage('Select Online, Offline, or Hybrid learning mode.'),
    body('duration_preference').trim().notEmpty().isLength({ max: 120 }).withMessage('Please select a duration preference.'),
    body('skill_level')
      .isIn(['Beginner', 'Intermediate', 'Advanced'])
      .withMessage('Select your current skill level.'),
    body('message').optional({ checkFalsy: true }).trim().isLength({ max: 2000 }),
  ],
  enquiryController.submitCourseEnquiry
);

module.exports = router;
