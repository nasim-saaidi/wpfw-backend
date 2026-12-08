import { useEffect, useState } from "react";
import ProjectCard from "../components/ProjectCard.jsx";
import ProjectForm from "../components/ProjectForm.jsx";
import { useAuth } from "../auth/AuthContext.jsx";
import { getProjects, createProject, updateProject, deleteProject } from "../api/projects.js";

export default function ProjectsPage() {
    const { canEdit } = useAuth();
    const [projects, setProjects] = useState([]);
    const [status, setStatus] = useState("loading");
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");
    const [editing, setEditing] = useState(undefined);
    const [busy, setBusy] = useState(false);

    async function loadProjects(signal) {
        const data = await getProjects(signal);
        if (signal?.aborted) {
            return;
        }
        setProjects(data);
        if (data.length > 0) {
            
            setStatus("success")
        } else {
            setStatus("empty")
        }
    }

    useEffect(() => {
        const controller = new AbortController();
        loadProjects(controller.signal).catch((error) => {
            if (error.name !== "AbortError") {
                setError(error.message);
                setStatus("error");
            }
        });
        return () => {
            controller.abort();
        };
    }, []);


    async function saveProject(project) {
        setBusy(true);
        setError("");
        setMessage("");
        try {
            if (editing) {
                await updateProject(editing.id, project);
            } else {
                console.log("createproject is aangroepen")
                await createProject(project);
            }

            setEditing(undefined);
            await loadProjects();
            setMessage("Project opgeslagen");
        } catch (error) {
            setError(error.message);
        } finally {
            setBusy(false);
        }
    }

    async function removeProject(project) {
        if (!window.confirm(`Project "${project.title}" verwijderen?`)) {
            return;
        }
        setBusy(true);
        setError("");
        setMessage("");
        try {
            await deleteProject(project.id);
            await loadProjects();
            setMessage("Project verwijderd.");
        } catch (error) {
            setError(error.message);
        } finally {
            setBusy(false);
        }
    }

    return (<section aria-label="Projects" >
        <div className="mb-10 max-w-2x1">
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-green-400">De collectie</p>
            <h1 className="mb-4 text-4xl font-black tracking-tight text-white sm:text-5xl">Projecten om te ontdekken</h1>
            <p className="text-lg leading-relaxed text-slate-400">Kies een project en bekijk de details.</p>
        </div>
        { message && <p role="status" className="success">{message}</p> }
        { error && <p role="alert">{error}</p> }

        {
        canEdit && (
            <>
                <button
                    className="btn-primary"
                    onClick={() => setEditing(null)}
                    disabled={busy}
                >
                    Nieuwe Project
                </button>


                {
                    editing !== undefined && (
                        <ProjectForm
                            project={editing}
                            onSave={saveProject}
                            onCancel={() => setEditing(undefined)}
                            busy={busy}
                        />
                    )
                }
            </>
        )
    }

    { status === "loading" && <p role="status">Projecten laden…</p> }
    { status === "error" && <p>De lijst is niet beschikbaar.</p> }
    { status === "empty" && <p>Er zijn nog geen projecten.</p> }

    {
        status === "success" && (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {projects.map((project) => (
                    <div key={project.id} className="grid content-start gap-2">
                        <ProjectCard project={project} />
                        {canEdit && (
                            <div className="actions">
                                <button
                                    className="btn-secondary"
                                    onClick={() => setEditing(project)}
                                    disabled={busy}>
                                    wijzigen
                                </button>
                                <button
                                    className="btn-secondary"
                                    onClick={() => removeProject(project)}
                                    disabled={busy}
                                >
                                    Verwijderen
                                </button>
                            </div>
                        )}

                    </div>
                ))}
            </div>
        )
    }
    </section >
    );
}