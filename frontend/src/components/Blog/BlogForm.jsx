import { useEffect, useState } from "react";

export default function BlogForm({ blog, onSave, onCancel, busy }) {
    const [title, settitle] = useState("");
    const [content, setcontent] = useState("");
    const [internalnotes, setinternalnotes] = useState("");
    const [date, setdate] = useState("");

    const [error, setError] = useState("");

    useEffect(() => {
        settitle(blog?.title ?? "");
        setcontent(blog?.content ?? "");
        setdate(blog?.date ?? "");

        setError("");
    }, [blog]);

    async function submit(event) {
        event.preventDefault();
        if (title.trim().length < 2) {
            setError("Titel moet tenminste 2 tekens hebben");
            return;
        }
        if (content.trim().length < 20) {
            setError("Beschrijving moet tenminste 20 letters hebben");
            return
        }
    


        const year = Number(date.split("-")[0]);

        if (!date || year < 1888 || year > 2100) {
            setError("Vul een geldige datum en tijd in.");
            return;
        }
        const adjustedDate = new Date(new Date(date).getTime() - new Date(date).getTimezoneOffset() * 60000).toISOString()

        setError("");
        await onSave({ title: title.trim(), content: content.trim(), date: adjustedDate, internalnotes: internalnotes});
    }


    return <form onSubmit={submit} className="form-card">
        <h3>{blog ? "Blog wijzigen" : "Blog toevoegen"}</h3>

        <label htmlFor="title">Titel *</label>
        <input
            id="title"
            value={title}
            onChange={e => settitle(e.target.value)}
            minLength="2"
            maxLength="150"
            required
            disabled={busy}
        />

        <label htmlFor="content">Inhoud *</label>
        <input
            id="content"
            value={content}
            onChange={e => setcontent(e.target.value)}
            minLength="20"
            required
            disabled={busy}
        />

        <label htmlFor="internalnotes">Interne notities *</label>
        <input
            id="internalnotes"
            value={internalnotes}
            onChange={e => setinternalnotes(e.target.value)}
            required
            disabled={busy}
        />

        <label htmlFor="date">Datum *</label>
        <input
            id="date"
            type="datetime-local"
            value={date}
            onChange={e => setdate(e.target.value)}
            min="1888-01-01T00:00"
            max="2100-12-31T23:59"
            required
            disabled={busy}
        />

        {error && <p role="alert">{error}</p>}

        <div className="actions">
            <button
                className="btn-primary"
                type="submit"
                disabled={busy}
            >
                {busy ? "Bezig…" : "Opslaan"}
            </button>

            <button
                className="btn-secondary"
                type="button"
                onClick={onCancel}
                disabled={busy}
            >
                Annuleren
            </button>
        </div>
    </form>


}