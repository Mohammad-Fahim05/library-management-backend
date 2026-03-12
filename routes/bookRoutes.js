const express = require("express");
const router = express.Router();

const {
addBook,
getAllBooks,
getBookById,
updateBook,
deleteBook,
searchBooks
} = require("../controllers/bookController");

router.post("/", addBook);

router.get("/", getAllBooks);

router.get("/search", searchBooks);

router.get("/:id", getBookById);

router.put("/:id", updateBook);

router.delete("/:id", deleteBook);

module.exports = router;