const express = require("express");
const cors = require("cors");
const bcrypt = require("bcrypt");

const app = express();
app.use(express.json());
app.use(cors());

app.get("/", (request, response) => {
    response.json({hola:'hola mundo'});
});

const port = process.env.PORT;
app.listen(3030, () => console.log("El servidor encendio en el puerto 3030"));