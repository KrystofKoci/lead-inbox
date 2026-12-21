import { describe, it, expect } from "vitest";
import {
  countByStatus,
  filterLeads,
  findLeadByEmail,
  findLeadByName,
  formatLead,
  upgradeLeadStatus,
} from "./leadUtils";
import type { Lead } from "./types";

describe("leadUtils", () => {
  const leads: Lead[] = [
    { name: "Jana Novakova", email: "jana@example.com", status: "new" },
    {
      name: "Peter Dvorak",
      email: "petr@example.com",
      status: "contacted",
      phone: "123456789",
    },
    { name: "Eva Mala", email: "eva@example.com", status: "new" },
  ];

  describe("countByStatus", () => {
    it("should count leads by status", () => {
      expect(countByStatus(leads, "new")).toBe(2);
      expect(countByStatus(leads, "contacted")).toBe(1);
      expect(countByStatus(leads, "lost")).toBe(0);
    });
  });

  describe("findLeadByEmail", () => {
    it("should find a lead by email", () => {
      const lead = findLeadByEmail(leads, "jana@example.com");
      expect(lead).toBeDefined();
      expect(lead?.name).toBe("Jana Novakova");
    });

    it("should return undefined for a non-existent email", () => {
      const lead = findLeadByEmail(leads, "nonexistent@example.com");
      expect(lead).toBeUndefined();
    });
  });

  describe("formatLead", () => {
    it("should format a lead correctly", () => {
      const lead = leads.find((lead) => lead.name === "Jana Novakova");
      if (!lead) throw new Error("Lead not found");
      expect(formatLead(lead)).toBe("Jana Novakova (jana@example.com)");
    });
  });
  describe("findLeadByName", () => {
    it("should find a lead by name", () => {
      const lead = findLeadByName(leads, "Peter Dvorak");
      expect(lead).toBeDefined();
      expect(lead?.email).toBe("petr@example.com");
    });
    it("should return undefined for a non-existent name", () => {
      const lead = findLeadByName(leads, "Non Existent");
      expect(lead).toBeUndefined();
    });
  });
  describe("upgradeLeadStatus", () => {
    it("should upgrade the status of a lead", () => {
      const updatedLeads = upgradeLeadStatus(
        leads,
        "jana@example.com",
        "contacted",
      );
      const updatedLead = findLeadByEmail(updatedLeads, "jana@example.com");
      expect(updatedLead?.status).toBe("contacted");
    });
  });

  describe("filterLeads", () => {
    it("should filter by query", () => {
      const result = filterLeads(leads, "jana");
      expect(result).toHaveLength(1);
      expect(result[0]?.name).toBe("Jana Novakova");
    });

    it("should filter by status when query is empty", () => {
      const result = filterLeads(leads, "", "new");
      expect(result).toHaveLength(2);
    });

    it("should return an empty array when nothing matches", () => {
      const result = filterLeads(leads, "xyz");
      expect(result).toEqual([]);
    });
  });
});
