
const sqlite3 = require("sqlite3").verbose();
const db = new sqlite3.Database(":memory:");

db.serialize(() => {
  db.run(`CREATE TABLE events (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    actor_id TEXT,
    verb TEXT,
    object_id TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  db.run(`CREATE TABLE feed_targets (
    event_id INTEGER,
    user_id TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);
});

module.exports = {
  insertEvent(event) {
    return new Promise(res => {
      db.run(
        "INSERT INTO events (actor_id, verb, object_id) VALUES (?,?,?)",
        [event.actor_id, event.verb, event.object_id],
        function () { res({ id: this.lastID }); }
      );
    });
  },

  insertFeedTarget(eventId, userId) {
    return new Promise(res => {
      db.run(
        "INSERT INTO feed_targets (event_id, user_id) VALUES (?,?)",
        [eventId, userId],
        res
      );
    });
  },

  fetchFeed(userId, cursor, limit) {
    return new Promise(res => {
      db.all(
        `SELECT e.* FROM feed_targets f
         JOIN events e ON e.id = f.event_id
         WHERE f.user_id = ? AND f.created_at < ?
         ORDER BY f.created_at DESC
         LIMIT ?`,
        [userId, cursor, limit],
        (_, rows) => res(rows)
      );
    });
  }
};
