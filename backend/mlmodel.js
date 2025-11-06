const Sentiment = require("sentiment");
const sentiment = new Sentiment();

function classifyUrgency(text) {
  const score = sentiment.analyze(text).score;
  if (score <= -3) return "High";
  else if (score <= 1) return "Medium";
  else return "Low";
}

module.exports = { classifyUrgency };

    