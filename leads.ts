import { countByStatus, findLeadByEmail, formatLead } from "./leadUtils";
import type { Lead } from "./types";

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

const newLeads = leads.filter((lead) => lead.status === "new");
console.log("Výpis nových leadů", newLeads);

const peter = leads.find((lead) => lead.name === "Peter Dvorak");

if (peter?.phone) {
  console.log("Peter phone:");
} else {
  console.log("Telefon chybí"); //třeba text, že telefon chybí
}

console.log("Počet nových leadů:", countByStatus(leads, "new")); // Output: 2
console.log("Délka telefonního čísla Petra:", peter?.phone?.length);
const emails = leads.map((lead) => lead.email);
console.log("E-maily leadů:", emails); // Output: ["jana@example.com", "petr@example.com", "eva@example.com"]

//console.log("formatLead:", formatLead(leads[0])); NAHRAZENÍ FUNKCÍ NÍŽE Output: "Jana Novakova (jana@example.com)"
const jana = leads.find((lead) => lead.email === "Jana Novakova");
if (jana) {
  console.log("Jana lead:", formatLead(jana));
}
console.log("findLeadByEmail:", findLeadByEmail(leads, "jana@example.com")); // Output: { name: "Jana Novakova", email: "jana@example.com"}
const found = findLeadByEmail(leads, "eva@example.com");
if (found) {
  console.log("Found lead:", formatLead(found));
}
