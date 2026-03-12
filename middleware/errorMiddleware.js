const notFound = (req,res,next)=>{
res.status(404);
throw new Error("Route Not Found");
};

const errorHandler = (err,req,res,next)=>{

const statusCode=res.statusCode===200?500:res.statusCode;

res.status(statusCode).json({
success:false,
message:err.message,
stack:process.env.NODE_ENV==="development"?err.stack:null
});
};

module.exports={
notFound,
errorHandler
};