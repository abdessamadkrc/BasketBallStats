import express from "express";
import cors from "cors";
import {adminRouter} from "./Routes/AdminRoute.js";



const app = express();
const PORT = 8082;


app.use(cors({
  origin:["http://localhost:5173"],
  methods:["GET", "POST", "PUT","DELETE"],
  credentials:true

}));
app.use(express.json());

app.use('/auth',adminRouter);
app.use(express.static('Public'))



// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

