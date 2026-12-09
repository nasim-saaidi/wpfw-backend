import { useNavigate, useParams } from "react-router";
import ProjectForm from "../../components/Project/ProjectForm.jsx";
import { getProject, createProject, updateProject } from "../../api/projects.js";
import { useEffect, useState } from "react";


export default function ProjectFormPage() {
    const navigate = useNavigate();
    const { id } = useParams();
    const [project, setProject] = useState(undefined);
    const [error, setError] = useState("");
    const [busy, setBusy] = useState(false)


    useEffect(() => {

        async function loadProject() {
            if (!id) return;
            try {
                const project = await getProject(id);
                setProject(project);

            } catch (error) {
                setError("Project niet gevonden");
            } finally {
                setBusy(false);
            }
        }
        loadProject();
    }, [id]);

    async function saveProject(projdata) {
        setBusy(true);
        try {
            if (id) {
                await updateProject(id, projdata)
            } else {
                await createProject(projdata);
            }
            navigate("/projects")
        } catch (error) {
            setError(error.message)
        } finally {
            setBusy(false);
        }
    }


    return (

        <section>
            {error && <p role="alert">{error}</p>}

            <h1>{id ? "Project wijzigen" : "Nieuw project"}</h1>

            {id && !project && !error ? (<p>Project laden...</p>)
                : (
                    <ProjectForm
                        project={project}
                        onSave={saveProject}
                        onCancel={() => navigate("/projects")}
                        busy={busy}
                    />)
            }

        </section>
    );
}