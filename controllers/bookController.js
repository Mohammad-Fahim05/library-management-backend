const Book = require("../models/Book");

// Add Book
exports.addBook = async (req, res, next) => {
try {

const book = await Book.create(req.body);

res.status(201).json({
success: true,
data: book
});

} catch (error) {
next(error);
}
};

// Get All Books
exports.getAllBooks = async (req, res, next) => {
try {

const books = await Book.find();

res.status(200).json({
success: true,
count: books.length,
data: books
});

} catch (error) {
next(error);
}
};

// Get Book by ID
exports.getBookById = async (req, res, next) => {
try {

const book = await Book.findById(req.params.id);

if(!book){
return res.status(404).json({message:"Book not found"});
}

res.status(200).json({
success:true,
data:book
});

} catch(error){
next(error);
}
};

// Update Book
exports.updateBook = async (req,res,next)=>{
try{

const book = await Book.findByIdAndUpdate(
req.params.id,
req.body,
{new:true}
);

if(!book){
return res.status(404).json({message:"Book not found"});
}

res.status(200).json({
success:true,
data:book
});

}catch(error){
next(error);
}
};

// Delete Book
exports.deleteBook = async (req,res,next)=>{
try{

const book = await Book.findByIdAndDelete(req.params.id);

if(!book){
return res.status(404).json({message:"Book not found"});
}

res.status(200).json({
success:true,
message:"Book deleted"
});

}catch(error){
next(error);
}
};

// Search Book
exports.searchBooks = async (req,res,next)=>{
try{

const {title,author}=req.query;

const filter={};

if(title){
filter.title={$regex:title,$options:"i"};
}

if(author){
filter.author={$regex:author,$options:"i"};
}

const books=await Book.find(filter);

res.status(200).json({
success:true,
count:books.length,
data:books
});

}catch(error){
next(error);
}
};