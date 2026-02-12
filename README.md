# MERN Stack Machine Test Project

Complete full-stack application with Next.js frontend and Express.js backend, with MongoDB database.

## 📁 Project Structure

```
xicom/
├── frontend/          # Next.js frontend
└── backend/           # Express.js backend
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- MongoDB installed locally or MongoDB Atlas account

### Backend Setup

1. Navigate to backend folder:
```bash
cd backend
```

2. Install dependencies (Already done):
```bash
npm install
```

3. Configure MongoDB:
   - Edit `.env` file if needed
   - Default MongoDB URI: `mongodb://localhost:27017/mern_machine_test`
   - Make sure MongoDB is running locally, or update the URI to use MongoDB Atlas

4. Start MongoDB (if using local installation):
```bash
# On Windows
net start MongoDB

# Or start MongoDB Compass
```

5. Run the backend server:
```bash
npm run dev
```

Backend will run on: http://localhost:5000

### Frontend Setup

1. Navigate to frontend folder:
```bash
cd frontend
```

2. Install dependencies (if needed):
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

Frontend will run on: http://localhost:3000

## 📝 Features

### Form Fields
- **First Name** (Required)
- **Last Name** (Required)
- **Email** (Required, validated)
- **Date of Birth** (Required, minimum 18 years age)
- **Residential Address** - Street & State (Required)
- **Permanent Address** - Street & State (Conditional based on checkbox)
- **Same as Residential Address** - Checkbox
- **Document Upload** - Minimum 2 documents required (JPEG, PNG, PDF)

### Validation Rules
1. All fields marked with * are mandatory
2. Date of birth: Minimum age should be 18 years
3. If "Same as Residential" is checked, permanent address is auto-filled
4. Minimum 2 documents required with file name, type, and file upload
5. Document type validation (JPEG, PNG, PDF only)
6. File size limit: 5MB per file

## 🛠️ Tech Stack

### Frontend
- **Framework**: Next.js 15+ with TypeScript
- **Styling**: Tailwind CSS
- **UI**: Modern gradient design with animations

### Backend
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **File Upload**: Multer middleware
- **Validation**: Built-in Mongoose validators
- **CORS**: Enabled for frontend communication

## 📡 API Endpoints

### POST /api/candidates/submit
Submit candidate form with documents
- **Method**: POST
- **Content-Type**: multipart/form-data
- **Body**: Form data with documents array

### GET /api/candidates
Get all submitted candidates
- **Method**: GET
- **Response**: Array of all candidates

### GET /api/candidates/:id
Get candidate by ID
- **Method**: GET
- **Response**: Single candidate object

### GET /api/health
Health check endpoint
- **Method**: GET
- **Response**: Server status

## 📂 Backend Structure

```
backend/
├── server.js                    # Main server file
├── models/
│   └── Candidate.js            # Mongoose schema
├── routes/
│   └── candidateRoutes.js      # API routes
├── controllers/
│   └── candidateController.js  # Business logic
├── middleware/
│   └── upload.js               # Multer file upload config
├── uploads/                     # Uploaded files storage
├── .env                        # Environment variables
└── package.json
```

## 🎨 Frontend Features

- Beautiful gradient UI with purple/indigo theme
- Responsive design (mobile & desktop)
- Real-time form validation
- Dynamic document upload fields (2-5 documents)
- Loading states and success/error messages
- Conditional rendering for permanent address
- File type and size validation

## 🔧 Environment Variables

### Backend (.env)
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/mern_machine_test
NODE_ENV=development
```

## 💾 MongoDB Setup

If you don't have MongoDB installed:

### Option 1: Local MongoDB
1. Download and install MongoDB Community Server
2. Start MongoDB service
3. The app will create the database automatically

### Option 2: MongoDB Atlas (Cloud)
1. Create account at https://www.mongodb.com/cloud/atlas
2. Create a free cluster
3. Get connection string
4. Update MONGODB_URI in backend/.env file

## 🧪 Testing

1. Start both backend and frontend servers
2. Open http://localhost:3000 in browser
3. Fill the form with test data
4. Upload at least 2 documents
5. Click Submit
6. Check MongoDB database for saved data

## 📸 Screenshots

The form includes:
- Modern gradient header
- Clean input fields with focus states
- Checkbox for same as residential address
- Dynamic document upload section
- Beautiful submit button
- Task notes at bottom

## 🎯 Implementation Notes

1. **Age Validation**: Automatically validates 18+ years using Date of Birth
2. **Address Logic**: Permanent address auto-copies when checkbox is checked
3. **File Validation**: Only accepts JPEG, PNG, PDF files up to 5MB
4. **Error Handling**: Comprehensive error messages for user feedback
5. **Database**: Auto-creates collections and indexes

## 🚨 Important Notes

- Make sure MongoDB is running before starting the backend
- Backend must be running on port 5000 for frontend to connect
- Uploaded files are stored in `backend/uploads/` folder
- Check console for any errors during development

## 📞 Support

If you encounter any issues:
1. Ensure MongoDB is running
2. Check if ports 3000 and 5000 are available
3. Verify all npm packages are installed
4. Check console for error messages

---

**Created for MERN Stack Machine Test**
