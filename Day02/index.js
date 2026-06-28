const express = require("express");

const app = express();
const Bookstore =[
    { id:1 , name : "Godan" , author:"Munshi PremChand"},
    { id:2 , name : "Bhaktin" , author:"Mahadevi Barma"},
    { id:3 , name : "Gaban" , author:"Munshi PremChand"},
    { id:4 , name : "Nastik" , author:"Bhagat singh"},
    { id:5 , name : "Hari Ghas par Kshad bhar" , author:"NagaRjun"},
    { id:6 , name : "Namak ka Daroga" , author:"Munshi PremChand"}
]

app.use(express.json());

app.get("/book", (req, res) => {
    res.send(Bookstore); 
});

app.get("/book/:id", (req, res) => {
    const bookId = Number(req.params.id);
    const book = Bookstore.find(b => b.id === bookId);
    
    if (book) {
        res.send(book);
    } else {
        res.status(404).send({ message: "Book not found" });
    }
});

// Optimized POST route
app.post("/book", (req, res) => {
    const { name, author } = req.body;

    // Validation: Ensure the client sent a name and an author
    if (!name || !author) {
        return res.status(400).send({ message: "Name and author are required" });
    }

    // Auto-calculate the next ID based on the last item in the array
    const nextId = Bookstore.length > 0 ? Bookstore[Bookstore.length - 1].id + 1 : 1;

    const newBook = {
        id: nextId,
        name: name,
        author: author
    };

    Bookstore.push(newBook);

    res.status(201).send({
        message: "Book added successfully!",
        data: newBook
    });
});

// DELETE a book by ID
app.delete("/book/:id", (req, res) => {
    const bookId = Number(req.params.id);
    
    // Find the index of the book in the array
    const bookIndex = Bookstore.findIndex(b => b.id === bookId);

    // If findIndex returns -1, it means the book wasn't found
    if (bookIndex === -1) {
        return res.status(404).send({ message: "Book not found. Cannot delete." });
    }

    // Remove 1 item at the specified index
    const deletedBook = Bookstore.splice(bookIndex, 1);

    // Send back a success message along with the deleted book info
    res.send({
        message: "Book deleted successfully!",
        deletedBook: deletedBook[0]
    });
});

// PATCH (partially update) a book by ID
app.patch("/book/:id", (req, res) => {
    const bookId = Number(req.params.id);
    
    // Find the book in the array
    const book = Bookstore.find(b => b.id === bookId);

    // If the book doesn't exist, return a 404
    if (!book) {
        return res.status(404).send({ message: "Book not found" });
    }

    // Update only the fields provided in the request body
    if (req.body.name) book.name = req.body.name;
    if (req.body.author) book.author = req.body.author;

    // Send back a success message along with the updated book
    res.send({
        message: "Book updated successfully!",
        updatedBook: book
    });
});

app.listen(4000, () => {
    console.log("Server is running on port 4000");
});