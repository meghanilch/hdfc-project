
const Joi = require('joi');
const User = require('../models/User');
const Tesseract = require('tesseract.js');
const path = require('path');

const kycSchema = Joi.object({
  fullName: Joi.string().min(2).required(),
  email: Joi.string().email().required(),
  phone: Joi.string().optional().allow(''),
  dob: Joi.date().optional().allow(''),
  address: Joi.string().optional().allow(''),
  documentType: Joi.string().optional().allow('')
});

exports.submitKyc = async (req, res) => {
  try {
    const { error, value } = kycSchema.validate(req.body);
    if (error) return res.status(400).json({ message: error.details[0].message });

    if (!req.file) return res.status(400).json({ message: 'Document file is required' });

    // create record
    const user = new User({
      ...value,
      documentFile: req.file.filename || req.file.path
    });

    // Save first
    await user.save();

    // Optionally run OCR (if enabled)
    if (process.env.OCR_ENABLED === 'true' || process.env.OCR_ENABLED === '1' || process.env.OCR_ENABLED === 'true') {
      try {
        const filePath = path.join(__dirname, '..', '..', 'uploads', req.file.filename);
        const { data: { text } } = await Tesseract.recognize(filePath, 'eng', { logger: m => { /* console.log(m) */ } });
        user.ocrText = text;
        await user.save();
      } catch (ocrErr) {
        console.error('OCR failed:', ocrErr);
        // continue even if OCR fails
      }
    }

    return res.status(201).json({ message: 'KYC submitted', userId: user._id });
  } catch (err) {
    console.error(err);
    if (err.code === 11000) return res.status(400).json({ message: 'Email already exists' });
    return res.status(500).json({ message: 'Server error' });
  }
};

exports.getKycs = async (req, res) => {
  try {
    const { status, q, page = 1, limit = 25 } = req.query;
    const filter = {};
    if (status) filter.status = status;
    if (q) filter.$or = [{ fullName: { $regex: q, $options: 'i' } }, { email: { $regex: q, $options: 'i' } }];
    const skip = (page - 1) * limit;
    const items = await User.find(filter).sort({ createdAt: -1 }).skip(skip).limit(Number(limit));
    const total = await User.countDocuments(filter);
    res.json({ items, total });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getKyc = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await User.findById(id);
    if (!user) return res.status(404).json({ message: 'Not found' });
    res.json(user);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.updateStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    if (!['approved','rejected','pending'].includes(status)) return res.status(400).json({ message: 'Invalid status' });
    const user = await User.findByIdAndUpdate(id, { status }, { new: true });
    if (!user) return res.status(404).json({ message: 'Not found' });
    res.json({ message: 'Status updated', user });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};
