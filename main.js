import express from "express";
import pool from "./config/database.configs.js";
import { TABLE_SCHEMAS } from "./migration/index.js";
import apiRouter from "./routes/index.js";

const app = express();

app.use(express.json());

app.use("/api" , apiRouter);


try {
    await pool.query(TABLE_SCHEMAS)
    console.log("All tables succesfully migrated ✅")
} catch (error) {
    console.log("Table migration error ❎")
} 

const PORT = 4000;
app.listen(PORT , () => {
    console.log(`Listening on ${PORT}`);

});




