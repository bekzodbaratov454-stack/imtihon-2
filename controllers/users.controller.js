import pool from "../config/database.configs.js";

export const createUsers = async (req, res) => {
  try {
    const { name, email } = req.body;
    const result = await pool.query(
      `INSERT INTO users (name, email) VALUES ($1, $2) RETURNING *`,
      [name, email]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server da xatolik" });
  }
};

export const getAllusers = async (req, res) => {
  try {
    const result = await pool.query(`SELECT * FROM users ORDER BY id DESC`);
    res.json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server da xatolik" });
  }
};

export const getUser = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query(`SELECT * FROM users WHERE id = $1`, [id]);

    if (result.rowCount === 0) {
      return res.status(404).json({ message: "User topilmadi!" });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server da xatolik" });
  }
};