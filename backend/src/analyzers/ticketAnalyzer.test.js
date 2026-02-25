import { analyzeTicket } from "./ticketAnalyzer.js";

describe("Ticket Analyzer", () => {
  test("detects billing issues", () => {
    const result = analyzeTicket("Payment failed and refund not received");
    expect(result.category).toBe("Billing");
    expect(result.priority).toBe("P2"); 
    expect(result.confidence).toBeGreaterThan(0);
  });

  test("detects custom security rule", () => {
    const result = analyzeTicket("Security breach detected in system");
    expect(result.category).toBe("Technical");
    expect(result.priority).toBe("P0");
    expect(result.signals).toContain("security_issue");
    expect(result.confidence).toBe(0.95);
  });

  test("detects urgency keyword", () => {
    const result = analyzeTicket("Server is down, please fix ASAP");
    expect(result.priority).toBe("P0");
    expect(result.signals).toContain("down");
  });

  test("returns Other category if no keyword matched", () => {
    const result = analyzeTicket("Just a general question");
    expect(result.category).toBe("Other");
    expect(result.priority).toBe("P2");
  });
});