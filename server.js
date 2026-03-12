const express = require("express");
const dotenv = require("dotenv");

dotenv.config();

const connectDB = require("./config/db");

const bookRoutes = require("./routes/bookRoutes");

const {errorHandler,notFound}=require("./middleware/errorMiddleware");

connectDB();

const app = express();

app.use(express.json());

app.get("/",(req,res)=>{
res.json({
message:"Library Management System API Running"
});
});

app.use("/books",bookRoutes);

app.use(notFound);

app.use(errorHandler);

const PORT=process.env.PORT||5000;

app.listen(PORT,()=>{
console.log(`Server running on port ${PORT}`);
});