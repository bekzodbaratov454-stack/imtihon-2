import pool from "../config/database.configs.js";



export const createComments = async (req, res) => {
  try {
    const { text, post_id, user_id } = req.body;
    const result = await pool.query(
      `INSERT INTO comments (text, post_id, user_id) VALUES ($1, $2, $3) RETURNING *`,
      [text, post_id, user_id]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server da xatolik"});
  }
};






export const getCommentsPosts_id = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query(
      `SELECT * FROM comments WHERE post_id = $1 ORDER BY id DESC`,
      [id]
    );
    res.json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server da xatolik"});
  }
};



export const deleteComments = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query(
      `DELETE FROM comments WHERE id = $1 RETURNING *`,
      [id]
    );
    if (result.rowCount === 0) {
      return res.status(404).json({ message: "Komment topilmadi"});
    }
    res.json({ message: "Comment o'chirildi ✅", comment: result.rows[0] });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server da xatolik"});
  }
};
