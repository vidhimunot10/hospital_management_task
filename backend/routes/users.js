const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const User = require('../models/User');

// @route   GET api/users/doctors
// @desc    Get all doctors
// @access  Authenticated
router.get('/doctors', auth, async (req, res) => {
    try {
        const doctors = await User.find({ role: 'Doctor' }).select('firstName lastName email phoneNumber');
        res.json(doctors);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
