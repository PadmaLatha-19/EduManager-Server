const Parent = require('../schema/Parents');
const Student = require('../schema/Student');

exports.createParent = async (req, res) => {
    try {
        const student = await Student.findById(req.body.student);

        if (!student) {
            return res.status(404).json({ message: 'Student not found' });
        }

        const parent = await Parent.create(req.body);
        res.status(201).json(parent);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

exports.getParents = async (req, res) => {
    try {
        const parents = await Parent.find().populate('student');
        res.status(200).json(parents);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getParentById = async (req, res) => {
    try {
        const parent = await Parent.findById(req.params.id)
            .populate('student');

        if (!parent) {
            return res.status(404).json({ message: 'Parent not found' });
        }

        res.status(200).json(parent);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

exports.updateParent = async (req, res) => {
    try {
        if (req.body.student !== undefined) {
            const student = await Student.findById(req.body.student);

            if (!student) {
                return res.status(404).json({ message: 'Student not found' });
            }
        }

        const parent = await Parent.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        ).populate('student');

        if (!parent) {
            return res.status(404).json({ message: 'Parent not found' });
        }

        res.status(200).json(parent);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

exports.deleteParent = async (req, res) => {
    try {
        const parent = await Parent.findByIdAndDelete(req.params.id);

        if (!parent) {
            return res.status(404).json({ message: 'Parent not found' });
        }

        res.status(200).json({ message: 'Parent deleted successfully' });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};