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
            setBusy(true);
            try {
                const project = await getProject(id);
                setProject(project);

            } 
            catch (error) {
                if (error.status === 404) {
                    setError("Project niet gevonden");
                } else {
                    setError(error.message);
                }
            } finally {
                setBusy(false);
            }
        }
        loadProject();
    }, [id]);

    async function saveProject(data) {
        if (error === "Project niet gevonden") {
            return;
        }

        setBusy(true);
        let outcome = id ? "Aangepast" : "Aangemaakt";
        try {
            if ( id ) {
                await updateProject(id, data)
            } else {
                await createProject(data);
            }
            navigate("/projects", { state: { message: "Project " + outcome } })
        } catch (error) {
            setError(error.message)
        } finally {
            setBusy(false);
        }
    }


    return (

        <section>
            {error && <p role="alert">{error}</p>}


            {id && !project && error !== "Project niet gevonden" ?
                (
                    <p>Project laden...</p>
                )
                :
                error !== "Project niet gevonden" && (
                    <>
                        <h1>{id ? "Project wijzigen" : "Nieuwe Project"}</h1>

                        <ProjectForm
                            project={project}
                            onSave={saveProject}
                            onCancel={() => navigate("/projects")}
                            busy={busy}
                        />
                    </>
                )}

        </section>
    );
}