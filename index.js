import "dotenv/config";
import express from "express";
import cors from "cors";

import todos from "#resources/todo/todo.routes.js";

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

app.use(todos);

app.get("/", (req, res) => {
    res.send("hello");
})

app.listen(port, () => {
    console.log(`App Listening On Port ${port}`);
})