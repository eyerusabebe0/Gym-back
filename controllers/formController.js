const db = require("../config/db");

exports.submitForm = (req, res) => {
  const {
    name,
    email,
    phone,
    message,
    plan,
    preferredDays,
    preferredTime,
    startDate
  } = req.body;

  // 1. Check if email already exists
  const checkSql = "SELECT * FROM registration WHERE email = ?";

  db.query(checkSql, [email], (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: "Database error" });
    }

    // 2. If email exists
    if (results.length > 0) {
      return res.status(400).json({ message: "Email already registered" });
    }

    // 3. If not, insert new record
    const insertSql = `
      INSERT INTO registration 
      (name, email, phone, message, plan, preferredDays, preferredTime, startDate)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `;

    db.query(
      insertSql,
      [
        name,
        email,
        phone,
        message,
        plan,
        JSON.stringify(preferredDays),
        preferredTime,
        startDate
      ],
      (err, result) => {
        if (err) {
          console.error(err);
          return res.status(500).json({ message: "Database error" });
        }

        res.status(201).json({
          message: "Form submitted successfully",
          id: result.insertId
        });
      }
    );
  });
};