
import React, { useEffect, useState } from "react";

export default function App() {
  const [feed, setFeed] = useState([]);

  useEffect(() => {
    fetch("/feed?user_id=1")
      .then(r => r.json())
      .then(d => setFeed(d.items));
  }, []);

  useEffect(() => {
    const es = new EventSource("/notifications/stream?user_id=1");
    es.onmessage = e => console.log("Notification:", e.data);
  }, []);

  return (
    <div>
      <h1>Activity Feed</h1>
      {feed.map(f => (
        <div key={f.id}>{f.verb} {f.object_id}</div>
      ))}
    </div>
  );
}
