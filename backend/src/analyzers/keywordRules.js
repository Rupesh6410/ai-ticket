const rules = {
  categories: {
    Billing: ["refund", "invoice", "payment", "charge"],
    Technical: ["error", "bug", "crash", "down"],
    Account: ["login", "password", "reset"],
    "Feature Request": ["feature", "add", "improve"],
  },

  urgencyKeywords: ["urgent", "asap", "immediately", "critical", "down"],

  customRules: {
    security: ["hacked", "breach", "security"],
  },
};

export default rules;