
const events = [];

module.exports = {
  add(e) {
    events.push({ ...e, ts: Date.now() });
  },
  top(windowSec) {
    const cutoff = Date.now() - windowSec * 1000;
    const counts = {};
    events.filter(e => e.ts > cutoff).forEach(e => {
      counts[e.verb] = (counts[e.verb] || 0) + 1;
    });
    return counts;
  }
};
