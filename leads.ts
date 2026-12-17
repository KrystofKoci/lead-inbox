type Lead = {
    name: string;
    email: string;
    status: "new" | "contacted" | "lost";
    phone?: string;
};
 
const leads: Lead[] = [
    { name: "Jana Novakova", email: "jana@example.com", status: "new" },
    { name: "Peter Dvorak", email: "petr@example.com", status: "contacted" , phone: "123456789"},
    { name: "Eva Mala", email: "eva@example.com", status: "new"}
];

const newLeads = leads.filter(lead => lead.status === "new");
console.log("Výpis nových leadů",newLeads); // Output: 1

const peter = leads[1];

if (peter?.phone) { // tady už je jisté, že telefon existuje
    console.log("___");
} else {
    console.log("___");  //třeva text, že telefon chybí
}

function countByStatus(leads: Lead[], status: Lead["status"]): number {
    const matching = leads.filter(lead => lead.status === status);
    return matching.length;
}
console.log("Počet nových leadů:", countByStatus(leads, "new")); // Output: 2
console.log("Délka telefonního čísla Petra:", leads[1]?.phone?.length);
const email = leads.map(lead => lead.email);
console.log("E-maily leadů:", email); // Output: ["jana@example.com", "petr@example.com", "eva@example.com"]