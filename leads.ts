type Lead = {
    name : string;
    email : string;
    status: "new" | "contacted" | "lost";
};

const leads: Lead[] = [
    { name: "Jana Novakova", email: "jana@example.com", status: "new" },
    { name: "Peter Dvorak", email: "petr@example.com", status: "contacted"},
    { name: "Eva Mala", email: "eva@example.com", status: "new"}
];

const NewLead= leads.filter(lead => lead.status === "new");
console.log(NewLead);
