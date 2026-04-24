import express from "express";
import { db } from "./config/db.js";
import cors from 'cors'
const app = express();
const PORT = 3000;

app.use(express.json());

app.use(cors({
  origin: 'http://127.0.0.1:5500',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type']
}))

app.post("/api/books", (req, res) => {
  const { name, description, author, price, image } = req.body;

  if (!name || !description || !author || !price || !image) {
    return res.status(400).json("all fields are required");
  }

  const query = `INSERT INTO books (name,description,author,price,image) VALUES (?,?,?,?,?)`;

  db.run(query, [name, description, author, price, image], (err) => {
    if (err) {
      console.log('error in creating books');

    } else {
      console.log('added book in db successfuly');
      res.status(201).json('added book in db successfuly')

    }
  });


});

app.get('/api/books', (req, res) => {
  const query = `SELECT * FROM books`


  db.all(query, [], (err, rows) => {
    if (err) {
      console.log('something went wrong getting books');
      return
    }
    return res.status(200).json(rows)

  })

})

app.delete('/api/books/:id', (req, res) => {
  const { id } = req.params;
  if (!id) {
    return res.status(400).json({
      message: "missing book id",

    })
  }

  const query = `DELETE FROM books WHERE id = ?`
  db.run(query, [id], (err) => {
    if (err) {
      return res.status(400).json({ message: 'something went wrong while delete bokks' })

    }
    return res.status(200).json({ message: 'book was deleted successfully' })
  })
});





app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT} `);
});
