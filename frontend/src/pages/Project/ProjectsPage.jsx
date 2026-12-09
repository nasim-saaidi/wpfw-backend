import { useEffect, useState } from "react";
import ProjectCard from "../../components/Project/ProjectCard.jsx";
import { useAuth } from "../../auth/AuthContext.jsx";
import { getProjects, createProject, updateProject, deleteProject } from "../../api/projects.js";
import { useNavigate } from "react-router";
import { useLocation } from "react-router";


export default function ProjectsPage() {
    const { canEdit } = useAuth();
    const [projects, setProjects] = useState([]);
    const [status, setStatus] = useState("loading");
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");
    const [editing, setEditing] = useState(undefined);
    const [busy, setBusy] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();
    const [outermessage, setouterMessage] = useState(location.state?.message ?? "");
    
    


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
        navigate("/projects", { replace: true, state: null });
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



    return (<section aria-label="Projects" >
        <div className="mb-10 max-w-2x1">
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-green-400">Mijn projectencollectie</p>
            <h1 className="mb-4 text-4xl font-black tracking-tight text-white sm:text-5xl">Hier zie je al mijn projecten die ik gemaakt heb</h1>
            <p className="text-lg leading-relaxed text-slate-400">Kies een project en bekijk de details.</p>
        </div>
        
{outermessage && <p role="status">{outermessage}</p>}

        {error && <p role="alert">{error}</p>}
        {
            canEdit && (
                <>
                    <button
                        className="btn-primary"
                        onClick={() => navigate("/projects/new")}
                        disabled={busy}
                    >
                        Nieuwe Project
                    </button>


                </>
            )
        }

        {status === "loading" && <p role="status">Projecten laden…</p>}
        {status === "error" && <p>De lijst is niet beschikbaar.</p>}
        
        {status === "empty" && <p>Er zijn nog geen projecten.</p>}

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

                                        
                                        onClick={() => navigate(`/projects/${project.id}/edit`)}
                                        disabled={busy}
                                    >
                                        wijzigen
                                    </button>
                                    <button
                                        className="btn-secondary"
                                        onClick={ () => {
                                            if (window.confirm(`Project "${project.title}" verwijderen?`)) {
                                            navigate(`/projects/${project.id}/delete`);
                                            } else {
                                               navigate("/projects")
                                            }
                                            }
                                        }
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