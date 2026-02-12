const Candidate = require('../models/Candidate');

// Submit candidate form
exports.submitCandidate = async (req, res) => {
    try {
        const {
            firstName,
            lastName,
            email,
            dateOfBirth,
            residentialAddress,
            permanentAddress,
            sameAsResidential
        } = req.body;

        // Validate minimum 2 documents
        if (!req.files || req.files.length < 2) {
            return res.status(400).json({
                success: false,
                message: 'At least 2 documents are required'
            });
        }

        // Prepare documents array
        const documents = req.files.map(file => ({
            fileName: file.originalname,
            fileType: file.mimetype,
            filePath: file.path
        }));

        // Create candidate data
        const candidateData = {
            firstName,
            lastName,
            email,
            dateOfBirth,
            residentialAddress: JSON.parse(residentialAddress),
            sameAsResidential: sameAsResidential === 'true',
            documents
        };

        // Add permanent address if not same as residential
        if (sameAsResidential !== 'true') {
            candidateData.permanentAddress = JSON.parse(permanentAddress);
        }

        // Save to database
        const candidate = new Candidate(candidateData);
        await candidate.save();

        res.status(201).json({
            success: true,
            message: 'Candidate form submitted successfully',
            data: candidate
        });

    } catch (error) {
        console.error('Error submitting candidate:', error);

        // Handle duplicate email error
        if (error.code === 11000) {
            return res.status(400).json({
                success: false,
                message: 'This email is already registered. Please use a different email.'
            });
        }

        res.status(500).json({
            success: false,
            message: error.message || 'Error submitting candidate form'
        });
    }
};

// Get all candidates
exports.getAllCandidates = async (req, res) => {
    try {
        const candidates = await Candidate.find().sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: candidates.length,
            data: candidates
        });

    } catch (error) {
        console.error('Error fetching candidates:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching candidates'
        });
    }
};

// Get candidate by ID
exports.getCandidateById = async (req, res) => {
    try {
        const candidate = await Candidate.findById(req.params.id);

        if (!candidate) {
            return res.status(404).json({
                success: false,
                message: 'Candidate not found'
            });
        }

        res.status(200).json({
            success: true,
            data: candidate
        });

    } catch (error) {
        console.error('Error fetching candidate:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching candidate'
        });
    }
};
