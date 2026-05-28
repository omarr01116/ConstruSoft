export default function FormMessage({ type, message }) {
    if (!message) {
    }

    return (
        <p>
            {type === "success" ? "\u2714" : "\u26A0"}
            {message}
        </p>
    );
}