import pool from "../config/database.configs.js";

export const  createPosts = async (req , res) => {
    const {title , content , user_id , created_at} = req.body;
    const result = await pool.query(
        `INSERT INTO posts (title ,  content , user_id , created_at)
        VALUES ($1 , $2 , $3 , $4) RETURNING *`,
        [title , content , user_id , created_at]
    );
    res.status(201).json(result.rows[0]);
};





export const getAllPosts = async (req, res) => {
  try {
    const { search = "", page = 1, limit = 10 } = req.query;
    const offset = (page - 1) * limit;

    let baseQuery = `FROM posts WHERE 1=1`; 

    let values = [];
    let index = 1;

    if (search.trim()) {
      baseQuery += ` AND title ILIKE $${index}`;
      values.push(`%${search}%`);
      index++;
    }

    const countQuery = `SELECT COUNT(*) ${baseQuery}`;
    const common = await pool.query(countQuery, values);
    const total = Number(common.rows[0].count);


    baseQuery += ` ORDER BY id DESC LIMIT $${index} OFFSET $${index + 1}`;
    values.push(limit);
    values.push(offset);

    const result = await pool.query(`SELECT * ${baseQuery}`, values);

    res.json({
      data: result.rows,
      page: Number(page),
      limit: Number(limit),
      total

    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server da xatolik " });
  }
};






export const deletePosts = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      "DELETE FROM posts WHERE id = $1 RETURNING *",
      [id]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ message: "Post topilmadi" });
    }

    res.json({ message: "Post o'chirildi ✅", post: result.rows[0]});
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server da xatolik!" });
  }
};




export const getPost = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query("SELECT * FROM posts WHERE id = $1", [id]);

    if (result.rowCount === 0) {
      return res.status(404).json({ message: "Post topilmadi!" });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server da xatolik bor" });
  }
};



export const updatePosts = async (req, res) => {
  try {
    const { id } = req.params;     
    const { title, content } = req.body;

    const result = await pool.query(
      `UPDATE posts
       SET title = $1,
           content = $2
       WHERE id = $3
       RETURNING *`,
      [title, content, id]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ message: "Post topilmadi !"});
    }

    res.json({ message: "Post yangilandi ✅", post: result.rows[0]});
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};



// Endpointlar:
// POST /posts
// GET /posts
// GET /posts/:id
// PUT /posts/:id
// DELETE /posts/:id








