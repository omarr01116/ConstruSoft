import { useState } from "react";

export default function CreateTicket() {

    const [titulo, setTitulo] = useState("");
    const [descripcion, setDescripcion] = useState("");

    const handleSubmit = (event) => {
        event.preventDefault();
    };

    return (
        <form onSubmit={handleSubmit}>

            <div>
                <label>Título</label>
                <input
                    type="text"
                    value={titulo}
                    onChange={(event) => setTitulo(event.target.value)}
                />
            </div>

            <div>
                <label>Descripcion</label>
                <textarea
                    value={descripcion}
                    onChange={(event) => setDescripcion(event.target.value)}
                />
            </div>

            <button type="submit">Registrar Ticket</button>

        </form>
    );
}