function getValue(row, possibleKeys) {
    const keys = Object.keys(row);
    const foundKey = keys.find((key) => possibleKeys.some((possible) => key.toLowerCase().includes(possible.toLowerCase())));
    return foundKey ? row[foundKey] || "" : "";
}
export function mapRowsToCRM(rows) {
    return rows.map((row) => {
        return {
            leadName: getValue(row, ["name", "full name", "lead", "customer"]) || "Unknown",
            email: getValue(row, ["email", "mail"]),
            phone: getValue(row, ["phone", "mobile", "contact", "number"]),
            company: getValue(row, ["company", "business", "organization"]),
            source: getValue(row, ["source", "platform", "campaign"]) || "CSV Upload",
            notes: getValue(row, ["notes", "message", "description", "comment"]),
            createdAt: getValue(row, ["created", "date", "created at"]) ||
                new Date().toISOString()
        };
    });
}
