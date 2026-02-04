
const db = require("../db/db");
const analytics = require("./analytics");
const { notifyUser } = require("./notifications");

module.exports = async (req, res) => {
  const { actor_id, verb, object_id, target_user_ids } = req.body;

  const event = await db.insertEvent({ actor_id, verb, object_id });

  for (const uid of target_user_ids) {
    await db.insertFeedTarget(event.id, uid);
    notifyUser(uid, event);
  }

  analytics.add({ verb });
  res.json({ event_id: event.id });
};
