type Lead = {
    name: string;
    email: string;
    status: "new" | "contacted" | "lost";
    phone?: string;
};

const leads: Lead[] = [
    { name: "Jana Novakova", email: "jana@example.com", status: "new" , phone: "123456789" },
    { name: "Peter Dvorak", email: "petr@example.com", status: "contacted"},
    { name: "Eva Mala", email: "eva@example.com", status: "new"}
];

const newLeads = leads.filter(lead => lead.status === "new");
console.log(newLeads); // Output: 1

function countByStatus(leads: Lead[], status: Lead["status"]): number {
    const matching = leads.filter(lead => lead.status === status);
    return matching.length;
}
console.log(countByStatus(leads, "new")); // Output: 2

