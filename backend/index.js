
const express = require("express");
const app = express();
app.use(express.json());

app.post("/events", require("./services/events"));
app.get("/feed", require("./services/feed"));
app.get("/notifications/stream", require("./services/notifications").stream);
app.get("/notifications", require("./services/notifications").poll);
app.get("/top", (req,res)=>{
  const a = require("./services/analytics");
  res.json(a.top(req.query.window || 60));
});

app.listen(3000, () => console.log("API running"));
