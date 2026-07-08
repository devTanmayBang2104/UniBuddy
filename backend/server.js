const express = require("express");
const app = express();
require("dotenv").config();
const { dbConnect } = require("./config/database")
const PORT = process.env.PORT || 4000;
const path = require('path');
const cookieParser = require("cookie-parser")
const { auth, isAdmin } = require("./middlewares/auth");
const cors = require('cors'); //must add this request when send request from one port to other cors is important


// Allow requests from your frontend

const allowedOrigins = [
  'http://localhost:3000',
  'http://localhost:5173',
  'http://localhost:5174',
  'https://vercel-frontend-nine-chi.vercel.app',
  'https://studentguideclient.onrender.com',
  'https://unibuddy.us.kg',
  'https://www.unibuddy.us.kg',
  'https://unibuddy-frontend.netlify.app',
];

const corsOptions = {
  origin: function (origin, callback) {
    // Allow requests with no origin (mobile apps, curl, Render health checks)
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error(`CORS blocked: ${origin}`));
    }
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS', 'PATCH'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
};

app.use(cors(corsOptions));

// ✅ Handle preflight OPTIONS requests explicitly
// This is critical for Render free tier: when the server cold-starts,
// the first request is an OPTIONS preflight. Without this, the browser
// blocks the actual request thinking it's a CORS violation.
app.options(/.*/, cors(corsOptions));



// Add this line to parse JSON request bodies
app.use(express.json());
app.use(express.urlencoded({ extended: true })); // to handle form-data
// this is cookie parser
app.use(cookieParser());

// Serve static files in /public/uploads
app.use('/uploads', express.static(path.join(__dirname, 'public/uploads'))); // Serve images
// impoe=rtant as the server is in backend file so used the nodemon Backend/server.js for use the nodemon


const authRoutes = require("./routes/auth");
const hostelRoutes = require("./routes/hostelRoutes");
const hotel = require("./routes/hotelRoutes");
const mentorRoutes = require("./routes/mentorRoutes");
const booksRoutes = require("./routes/booksRoutes");
const profileRoutes = require('./routes/profileRoutes');
const academicRoutes = require('./routes/academic');
const interviewRoutes = require("./routes/interviewRoutes");
const paymentRoutes = require("./routes/paymentRoutes");

app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/user/profile", profileRoutes);
app.use("/api/hostels", hostelRoutes);
app.use("/api/hotel", hotel);
app.use("/api/mentors", mentorRoutes);
app.use('/api/books', booksRoutes);
app.use('/api/academic', academicRoutes);
app.use("/api/v1/interview", interviewRoutes);
app.use("/api/v1/payment", paymentRoutes);


// this will do connection with database
dbConnect();

// default route
app.get('/', (req, res) => {
  res.send(`<h1>This was an default route 6<h1>`)
})

app.listen(PORT, () => {
  console.log(`Server is running on the port ${PORT}`)
})
