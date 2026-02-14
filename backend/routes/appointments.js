const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Appointment = require('../models/Appointment');
const User = require('../models/User');

// @route   POST api/appointments
// @desc    Create new Appointment
// @access  Patient
router.post('/', auth, async (req, res) => {
    if (req.user.role !== 'Patient') {
        return res.status(403).json({ msg: 'Access Denied: Only patients can book appointments' });
    }
    const { doctorId, date, symptoms } = req.body;

    try {
        const doctor = await User.findById(doctorId);
        if (!doctor || doctor.role !== 'Doctor') {
            return res.status(400).json({ msg: 'Invalid Doctor selected' });
        }

        const newAppointment = new Appointment({
            patient: req.user.id,
            doctor: doctorId,
            date,
            symptoms
        });

        const appointment = await newAppointment.save();
        res.json(appointment);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   GET api/appointments
// @desc    Get all appointments for the logged-in user
// @access  Public (Role Based Filter)
router.get('/', auth, async (req, res) => {
    try {
        let appointments;
        if (req.user.role === 'Patient') {
            appointments = await Appointment.find({ patient: req.user.id })
                .populate('doctor', ['firstName', 'lastName', 'role'])
                .sort({ date: 1 });
        } else if (req.user.role === 'Doctor') {
            appointments = await Appointment.find({ doctor: req.user.id })
                .populate('patient', ['firstName', 'lastName', 'phone', 'email'])
                .sort({ date: 1 });
        } else if (req.user.role === 'Admin') {
            appointments = await Appointment.find()
                .populate('patient', ['firstName', 'lastName'])
                .populate('doctor', ['firstName', 'lastName'])
                .sort({ date: -1 });
        } else {
            return res.status(403).json({ msg: 'Access Denied' });
        }
        res.json(appointments);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   PUT api/appointments/:id
// @desc    Update Appointment Status
// @access  Doctor/Admin
router.put('/:id', auth, async (req, res) => {
    const { status } = req.body;

    try {
        let appointment = await Appointment.findById(req.params.id);

        if (!appointment) return res.status(404).json({ msg: 'Appointment not found' });

        // Authorization check
        if (req.user.role === 'Patient') {
            return res.status(403).json({ msg: 'Patients cannot update appointment status directly' });
        }
        if (req.user.role === 'Doctor' && appointment.doctor.toString() !== req.user.id) {
            return res.status(403).json({ msg: 'Not authorized to update this appointment' });
        }

        appointment.status = status;
        await appointment.save();

        res.json(appointment);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   DELETE api/appointments/:id
// @desc    Cancel Appointment
// @access  Patient/Admin
router.delete('/:id', auth, async (req, res) => {
    try {
        let appointment = await Appointment.findById(req.params.id);

        if (!appointment) return res.status(404).json({ msg: 'Appointment not found' });

        // Authorization check
        if (req.user.role === 'Patient' && appointment.patient.toString() !== req.user.id) {
            return res.status(403).json({ msg: 'Not authorized to delete this appointment' });
        }
        if (req.user.role === 'Doctor') {
            return res.status(403).json({ msg: 'Doctors cannot delete appointments, please cancel instead' });
        }

        await appointment.remove();
        res.json({ msg: 'Appointment removed' });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
