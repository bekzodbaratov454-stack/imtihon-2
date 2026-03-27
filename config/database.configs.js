import {Pool} from "pg";

const pool = new Pool({
    host : "localhost",
    port : 5432,
    user : "postgres",
    password : "8182",
    database : "blogs"
})

export default pool;