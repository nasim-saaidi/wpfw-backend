import { useEffect, useState } from "react";

export default function ProjectForm({ project, onSave, onCancel, busy }) {
    const [Title, setTitle] = useState("");
    const [Description, setDescription] = useState("");
    const [Category, setCategory] = useState("");
    const [Date, setDate] = useState("");
    const [Repo_link, setRepo_link] = useState("");
    const [Img_alt, setImg_alt] = useState("");
    const [Img_src, setImg_src] = useState("");
    const [error, setError] = useState("");

    useEffect(() => {
        setTitle(project?.Title ?? "");
        setDescription(project?.Description ?? "");
        setCategory(project?.Category ?? "");
        setDate(project?.Date ?? "");
        setRepo_link(project?.Repo_link ?? "");
        setImg_alt(project?.Img_alt ?? "");
        setImg_src(project?.Img_src ?? "");
        setError("");
    }, [project]);

    async function submit(event) {
        event.preventDefault();
        if (Title.trim().length < 2) {
            setError("Titel moet tenminste 2 tekens hebben");
            return;
        }
        if (Description.trim().length < 20) {
            setError("Beschrijving moet tenminste 20 letters hebben");
            return
        }


        if (
        Date.getYear < 1888 ||
        Date.getYear > 2100)   
        {
        setError("Vul een geldige datum in.");
        return;
        }


        setError("");
        await onSave({ Title: Title.trim(), Description: Description.trim(), Date: Date, Category: Category, Repo_link: Repo_link, Img_alt: Img_alt, Img_src: Img_src });
    }


    return <form onSubmit={submit} className="form-card">
        <h3>{project ? "Project wijzigen" : "Project toevoegen"}</h3>

        <label htmlFor="Title">Titel</label>
        <input
            id="Title"
            value={Title}
            onChange={e => setTitle(e.target.value)}
            minLength="2"
            maxLength="150"
            required
            disabled={busy}
        />

        <label htmlFor="Description">Beschrijving</label>
        <textarea
            id="Description"
            value={Description}
            onChange={e => setDescription(e.target.value)}
            minLength="20"
            required
            disabled={busy}
        />

        <label htmlFor="Category">Categorie</label>
        <input
            id="Category"
            value={Category}
            onChange={e => setCategory(e.target.value)}
            required
            disabled={busy}
        />

        <label htmlFor="Date">Datum</label>
        <input
            id="Date"
            type="Date"
            value={Date}
            onChange={e => setDate(e.target.value)}
            min="1888-01-01"
            max="2100-12-31"
            required
            disabled={busy}
        />

        <label htmlFor="Repo_link">Repository link</label>
        <input
            id="Repo_link"
            type="url"
            value={Repo_link}
            onChange={e => setRepo_link(e.target.value)}
            disabled={busy}
        />

        <label htmlFor="Img_alt">Afbeelding alt-tekst</label>
        <input
            id="Img_alt"
            value={Img_alt}
            onChange={e => setImg_alt(e.target.value)}
            disabled={busy}
        />

        <label htmlFor="Img_src">Afbeelding URL</label>
        <input
            id="Img_src"
            type="url"
            value={Img_src}
            onChange={e => setImg_src(e.target.value)}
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