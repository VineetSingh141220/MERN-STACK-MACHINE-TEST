const mongoose = require('mongoose');

const candidateSchema = new mongoose.Schema({
    firstName: {
        type: String,
        required: [true, 'First name is required'],
        trim: true
    },
    lastName: {
        type: String,
        required: [true, 'Last name is required'],
        trim: true
    },
    email: {
        type: String,
        required: [true, 'Email is required'],
        unique: true,
        lowercase: true,
        match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, 'Please enter a valid email']
    },
    dateOfBirth: {
        type: Date,
        required: [true, 'Date of birth is required'],
        validate: {
            validator: function (value) {
                const age = Math.floor((new Date() - new Date(value)) / (365.25 * 24 * 60 * 60 * 1000));
                return age >= 18;
            },
            message: 'Candidate must be at least 18 years old'
        }
    },
    residentialAddress: {
        street: {
            type: String,
            required: [true, 'Residential street is required'],
            trim: true
        },
        state: {
            type: String,
            required: [true, 'Residential state is required'],
            trim: true
        }
    },
    permanentAddress: {
        street: {
            type: String,
            trim: true
        },
        state: {
            type: String,
            trim: true
        }
    },
    sameAsResidential: {
        type: Boolean,
        default: false
    },
    documents: [{
        fileName: {
            type: String,
            required: true
        },
        fileType: {
            type: String,
            required: true,
            enum: ['image/jpeg', 'image/jpg', 'image/png', 'application/pdf']
        },
        filePath: {
            type: String,
            required: true
        },
        uploadedAt: {
            type: Date,
            default: Date.now
        }
    }],
    submittedAt: {
        type: Date,
        default: Date.now
    }
}, {
    timestamps: true
});

// Pre-save middleware to handle same as residential address
candidateSchema.pre('save', async function () {
    if (this.sameAsResidential) {
        this.permanentAddress = {
            street: this.residentialAddress.street,
            state: this.residentialAddress.state
        };
    }
});

module.exports = mongoose.model('Candidate', candidateSchema);
