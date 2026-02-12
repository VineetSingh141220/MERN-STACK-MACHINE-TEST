# 🚀 QUICK START GUIDE - MERN Stack Application

## ✅ Setup Complete!

Aapka MERN stack application successfully setup ho gaya hai! 

## 📂 File Structure

```
xicom/
├── frontend/              # Next.js Frontend (Port 3000)
│   ├── app/
│   │   ├── page.tsx      # Main candidate form
│   │   ├── layout.tsx
│   │   └── globals.css
│   ├── package.json
│   └── next.config.ts
│
├── backend/               # Express.js Backend (Port 5000)
│   ├── server.js         # Main server file
│   ├── models/
│   │   └── Candidate.js  # MongoDB Schema
│   ├── routes/
│   │   └── candidateRoutes.js
│   ├── controllers/
│   │   └── candidateController.js
│   ├── middleware/
│   │   └── upload.js     # File upload config
│   ├── uploads/          # Uploaded files storage
│   ├── .env             # Environment variables
│   └── package.json
│
└── README.md
```

## 🏃 Servers Running

✅ **Backend Server**: http://localhost:5000
✅ **Frontend Server**: http://localhost:3000

## 📋 Next Steps

### 1️⃣ MongoDB Setup (IMPORTANT!)

Aapko MongoDB install karna zaroori hai:

#### Option A: Local MongoDB (Recommended for Development)
```bash
# Download MongoDB Community Server from:
# https://www.mongodb.com/try/download/community

# After installation, start MongoDB service:
net start MongoDB

# Or use MongoDB Compass GUI application
```

#### Option B: MongoDB Atlas (Cloud - Free)
```bash
# 1. Create account: https://www.mongodb.com/cloud/atlas
# 2. Create free cluster
# 3. Get connection string
# 4. Update backend/.env file:
#    MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/mern_machine_test
```

### 2️⃣ Backend Commands

```bash
# Navigate to backend folder
cd backend

# Start development server (with auto-reload)
npm run dev

# Start production server
npm start
```

**Backend APIs:**
- POST `/api/candidates/submit` - Submit form with documents
- GET `/api/candidates` - Get all candidates
- GET `/api/candidates/:id` - Get candidate by ID
- GET `/api/health` - Health check

### 3️⃣ Frontend Commands

```bash
# Navigate to frontend folder
cd frontend

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

### 4️⃣ Test the Application

1. **Open browser**: http://localhost:3000
2. **Fill the form**:
   - Enter First Name, Last Name
   - Enter valid Email
   - Select Date of Birth (18+ years required)
   - Fill Residential Address
   - Check/uncheck "Same as Residential Address"
   - Upload minimum 2 documents (JPEG/PNG/PDF)
3. **Click Submit**
4. **Check MongoDB** for saved data

## 🎯 Form Validation Rules

1. ✅ All fields with * are mandatory
2. ✅ Minimum age: 18 years
3. ✅ Minimum 2 documents required
4. ✅ Valid file types: JPEG, PNG, PDF
5. ✅ Maximum file size: 5MB per file
6. ✅ If "Same as Residential" checked → Permanent address auto-filled
7. ✅ Email format validation

## 🔧 Configuration Files

### Backend (.env)
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/mern_machine_test
NODE_ENV=development
```

### Frontend (next.config.ts)
- Already configured for production builds
- No changes needed

## 📦 Installed Packages

### Backend Dependencies
- `express` - Web framework
- `mongoose` - MongoDB ODM
- `cors` - Cross-origin resource sharing
- `dotenv` - Environment variables
- `multer` - File upload handling
- `nodemon` (dev) - Auto-restart server

### Frontend Dependencies
- `next` - React framework
- `react` - UI library
- `typescript` - Type safety
- `tailwindcss` - Styling
- `eslint` - Code quality

## 🐛 Troubleshooting

### MongoDB Connection Error
```
❌ Error: connect ECONNREFUSED 127.0.0.1:27017
```
**Solution**: MongoDB service is not running
```bash
# Start MongoDB service
net start MongoDB

# Or use MongoDB Compass
```

### Port Already in Use
```
❌ Error: Port 3000 is already in use
```
**Solution**: 
```bash
# Kill the process using the port
# Or change port in package.json
```

### File Upload Error
```
❌ Error: Multer error
```
**Solution**: Check if `uploads` folder exists in backend directory

### CORS Error
```
❌ Error: CORS policy blocked
```
**Solution**: CORS is already enabled in backend. Make sure backend is running on port 5000.

## 📱 Features Implemented

✅ **Form Fields**
- First Name, Last Name
- Email with validation
- Date of Birth with age check (18+)
- Residential Address (Street, State)
- Permanent Address (conditional)
- "Same as Residential" checkbox
- Dynamic document uploads (2-5 files)

✅ **Backend Features**
- RESTful API
- MongoDB integration
- File upload with Multer
- Validation middleware
- Error handling
- CORS enabled

✅ **Frontend Features**
- Beautiful gradient UI
- Responsive design
- Real-time validation
- Loading states
- Success/Error messages
- TypeScript for type safety

## 🎨 Design Features

- 🌈 Modern gradient colors (Indigo to Purple)
- 📱 Fully responsive (Mobile, Tablet, Desktop)
- ⚡ Smooth animations and transitions
- 🎯 Focus states on inputs
- ✨ Clean and professional UI
- 🔔 User feedback messages

## 📝 Testing Checklist

- [ ] MongoDB connected successfully
- [ ] Backend server running on port 5000
- [ ] Frontend server running on port 3000
- [ ] Form loads correctly
- [ ] Can fill all fields
- [ ] Age validation works (18+)
- [ ] Email validation works
- [ ] "Same as Residential" checkbox works
- [ ] Can upload 2+ documents
- [ ] File type validation works
- [ ] Form submits successfully
- [ ] Success message shows
- [ ] Data saved in MongoDB

## 🔗 Useful Links

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000/api
- **Health Check**: http://localhost:5000/api/health
- **MongoDB Compass**: mongodb://localhost:27017

## 💡 Tips

1. Keep both terminal windows open (backend + frontend)
2. Check MongoDB connection before testing
3. Use MongoDB Compass to view saved data
4. Check browser console for any errors
5. Backend auto-restarts on file changes (nodemon)
6. Frontend has hot reload (Next.js)

## 🎓 Learning Resources

- **Next.js**: https://nextjs.org/docs
- **Express.js**: https://expressjs.com
- **MongoDB**: https://docs.mongodb.com
- **Mongoose**: https://mongoosejs.com
- **Tailwind CSS**: https://tailwindcss.com

---

## 🚀 Quick Commands Reference

### Start Everything
```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend  
cd frontend
npm run dev

# Terminal 3 - MongoDB (if local)
net start MongoDB
```

### Stop Servers
- Press `Ctrl + C` in each terminal

### View Logs
- Backend logs show in backend terminal
- Frontend logs show in frontend terminal
- Browser console shows frontend errors

---

**🎉 Congratulations! Aapka MERN stack application ready hai!**

Test karo aur enjoy karo! 😊

Agar koi problem aaye to:
1. Check MongoDB is running
2. Check both servers are running
3. Check console for errors
4. Verify all npm packages installed
