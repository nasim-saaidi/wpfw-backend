import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { getProject } from "../../api/projects.js";

export default function ProjectPage() {
    const{ projectId} = useParams();
    const [project, setProject] = useState(null);
    const [status, setStatus] = useState("loading");

    useEffect(() => {
        const controller = new AbortController();
        setStatus("loading");
        getProject(projectId, controller.signal)
        .then(data => {
            if (controller.signal.aborted) {
                return;
            }
            setProject(data);
            setStatus("success");
        })
        .catch(error => {
            if(error.name !== "AbortError") {
            setStatus(error.status === 404 ? "notfound" : "error");
            }
        });
        return () => {
            controller.abort();
        };
    }, [projectId]);

    if(status === "loading") {
        return <p role="status">Project laden...</p>
    }
    if(status === "error") {
        return <p role="alert">Project ophalen mislukt</p>;
    }
    if(status === "notfound") {
        return <p>Project niet gevonden.</p>
    }
    return (
        <article className="mx-auto max-w-3xl rounded-3xl border border-white/10 bg-white/5 p-8 shadow-2xl sm:p-12">
      <p className="mb-5 text-sm font-bold uppercase tracking-[0.25em] text-green-400">projectgegevens</p>
      <h1 className="mb-6 text-4xl font-black tracking-tight text-white sm:text-5xl">{project.title}</h1>
      <p className="mb-6 font-black tracking-tight text-white">{project.description}</p>
      <p className="mb-6 font-black tracking-tight text-white">de repo is <a className="text-blue-400" href={project.repo_link}>hier</a></p>
      
      <img src={project.img_src} alt={project.img_alt}></img>
      <p className="mb-10 text-lg text-slate-300">categorie: <span className="font-semibold text-white">{project.category}</span></p>
      <Link to="/projects" className="inline-flex rounded-lg border border-green-400/60 px-5 py-3 font-semibold text-green-300 transition hover:bg-green-400 hover:text-slate-950">
        ← Terug naar projecten
      </Link>
    </article>
    );
}