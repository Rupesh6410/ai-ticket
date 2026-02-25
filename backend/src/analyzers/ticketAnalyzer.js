import rules from "./keywordRules.js";

export function analyzeTicket(message) {
  const text = message.toLowerCase();

  let matchedKeywords = [];
  let category = "Other";

  // CATEGORY DETECTION
  for (const [cat, keywords] of Object.entries(rules.categories)) {
    for (const word of keywords) {
      if (text.includes(word)) {
        category = cat;
        matchedKeywords.push(word);
      }
    }
  }

  // CUSTOM SECURITY RULE
  for (const word of rules.customRules.security) {
    if (text.includes(word)) {
      return {
        category: "Technical",
        priority: "P0",
        signals: ["security_issue"],
        keywords: [word],
        confidence: 0.95,
      };
    }
  }

  // URGENCY
  const urgencySignals = rules.urgencyKeywords.filter((word) =>
    text.includes(word)
  );

  // PRIORITY
  let priority = "P2";

  if (
    urgencySignals.includes("down") ||
    urgencySignals.includes("critical")
  ) {
    priority = "P0";
  } else if (urgencySignals.length > 0) {
    priority = "P1";
  } else if (category === "Feature Request") {
    priority = "P3";
  }

  const confidence = Math.min(1, matchedKeywords.length / 5);

  return {
    category,
    priority,
    signals: urgencySignals,
    keywords: matchedKeywords,
    confidence,
  };
}