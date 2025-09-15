const express = require('express');
const connectDB = require('./config/db');
const cors=require('cors')
const autController=require('./controller/authController');
const commodityController=require('./controller/commoditiesController');
const studentController = require('./controller/studentController');




const app = express();

// Connect to MongoDB
connectDB();

//middleware to pass json data
app.use(express.json());
app.use(cors());

//Routes
app.use("/api/auth",autController);
app.use("/api/commodities",commodityController);
app.use("/api/students",studentController);



const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
