
const db = require("../db/db");

module.exports = async (req, res) => {
  const { user_id, cursor = new Date().toISOString(), limit = 10 } = req.query;
  const items = await db.fetchFeed(user_id, cursor, limit);
  const next_cursor = items.length ? items[items.length - 1].created_at : null;
  res.json({ items, next_cursor });
};
