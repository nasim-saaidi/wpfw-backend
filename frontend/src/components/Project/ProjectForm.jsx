import { useEffect, useState } from "react";

export default function ProjectForm({ project, onSave, onCancel, busy }) {
    const [title, settitle] = useState("");
    const [description, setdescription] = useState("");
    const [category, setcategory] = useState("");
    const [date, setdate] = useState("");
    const [repo_link, setrepo_link] = useState("");
    const [img_alt, setimg_alt] = useState("");
    const [img_src, setimg_src] = useState("");
    const [error, setError] = useState("");

    useEffect(() => {
        settitle(project?.title ?? "");
        setdescription(project?.description ?? "");
        setcategory(project?.category ?? "");
        setdate(project?.date ?? "");
        setrepo_link(project?.repo_link ?? "");
        setimg_alt(project?.img_alt ?? "");
        setimg_src(project?.img_src ?? "");
        setError("");
    }, [project]);

    async function submit(event) {
        event.preventDefault();
        if (title.trim().length < 2) {
            setError("Titel moet tenminste 2 tekens hebben");
            return;
        }
        if (description.trim().length < 20) {
            setError("Beschrijving moet tenminste 20 letters hebben");
            return
        }
    


        const year = Number(date.split("-")[0]);

        if (!date || year < 1888 || year > 2100) {
            setError("Vul een geldige datum in.");
            return;
        }


        setError("");
        await onSave({ title: title.trim(), description: description.trim(), date: date, category: category, repo_link: repo_link, img_alt: img_alt, img_src: img_src });
    }


    return <form onSubmit={submit} className="form-card">
        <h3>{project ? "Project wijzigen" : "Project toevoegen"}</h3>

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

        <label htmlFor="description">Beschrijving *</label>
        <input
            id="description"
            value={description}
            onChange={e => setdescription(e.target.value)}
            minLength="20"
            required
            disabled={busy}
        />

        <label htmlFor="category">Categorie *</label>
        <input
            id="category"
            value={category}
            onChange={e => setcategory(e.target.value)}
            required
            disabled={busy}
        />

        <label htmlFor="date">Datum *</label>
        <input
            id="date"
            type="date"
            value={date}
            onChange={e => setdate(e.target.value)}
            min="1888-01-01"
            max="2100-12-31"
            required
            disabled={busy}
        />

        <label htmlFor="repo_link">Repository link *</label>
        <input
            id="repo_link"
            type="url"
            value={repo_link}
            required
            onChange={e => setrepo_link(e.target.value)}
            disabled={busy}
        />

        <label htmlFor="img_alt">Afbeelding alt-tekst *</label>
        <input
            id="img_alt"
            value={img_alt}
            required
            onChange={e => setimg_alt(e.target.value)}
            disabled={busy}
        />

        <label htmlFor="img_src">Afbeelding URL *</label>
        <input
            id="img_src"
            type="url"
            value={img_src}
            required
            onChange={e => setimg_src(e.target.value)}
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