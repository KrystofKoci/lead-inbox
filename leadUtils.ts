import type { Lead } from "./types";

export function formatLead(lead: Lead): string {
  return `${lead.name} (${lead.email})`;
}

export function findLeadByEmail(
  leads: Lead[],
  email: string,
): Lead | undefined {
  return leads.find((lead) => lead.email === email);
}
export function countByStatus(leads: Lead[], status: Lead["status"]): number {
  const matching = leads.filter((lead) => lead.status === status);
  return matching.length;
}

export function findLeadByName(leads: Lead[], name: string): Lead | undefined {
  return leads.find((lead) => lead.name === name);
}

export function upgradeLeadStatus(
  leads: Lead[],
  email: string,
  newStatus: Lead["status"],
): Lead[] {
  return leads.map((lead) => {
    if (lead.email === email) {
      return { ...lead, status: newStatus };
    }
    return lead;
  });
}
