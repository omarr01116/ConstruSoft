const API_URL = "http://localhost:5016/api/ticket";

export async function createTicket(ticketData) {
    const responce = await fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(ticketData)
    });

    if (!responce.ok) {
        const errorText = await responce.text();
        throw new Error(errorText || "No se puede registrar el ticket.");
    }

    return await responce.json();
}