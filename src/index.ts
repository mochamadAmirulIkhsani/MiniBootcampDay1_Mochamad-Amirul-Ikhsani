import express from "express";

import notesroute from "./routes/notes.route";

const app = express();

app.use(express.json());


app.use('/api/notes', notesroute);
    


app.listen(3000, () => {
    console.log("Server is running on port 3000");
});


