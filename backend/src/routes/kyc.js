// backend/src/routes/kyc.js
const express = require('express');
const router = express.Router();
const upload = require('../middleware/upload');
const kycCtrl = require('../controllers/kycController');
const authAdmin = require('../middleware/authAdmin');

// public: submit KYC (multipart/form-data, field 'document')
router.post('/', upload.single('document'), kycCtrl.submitKyc);

// admin: list/search
router.get('/', authAdmin, kycCtrl.getKycs);
router.get('/:id', authAdmin, kycCtrl.getKyc);
router.patch('/:id/status', authAdmin, kycCtrl.updateStatus);

module.exports = router;
