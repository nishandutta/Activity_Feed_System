
const connections = new Map();

function notifyUser(userId, event) {
  const res = connections.get(userId);
  if (res) res.write(`data: ${JSON.stringify(event)}\n\n`);
}

function stream(req, res) {
  const userId = req.query.user_id;
  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  connections.set(userId, res);
  req.on("close", () => connections.delete(userId));
}

function poll(req, res) {
  res.json({ notifications: [] });
}

module.exports = { notifyUser, stream, poll };
