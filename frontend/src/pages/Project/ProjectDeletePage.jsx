import { useNavigate, useParams } from "react-router";
import { useEffect, useState } from "react";
import { getProject, deleteProject } from "../../api/projects.js";



export default function ProjectDeletePage() {
    const { id } = useParams();
    const [project, setProject] = useState(undefined);
    const [error, setError] = useState("");
    const [busy, setBusy] = useState(false);
    const navigate = useNavigate();


    useEffect(() => {
        let cancelled = false;

        async function loadProject() {


            try {
                const data = await getProject(id);

                await removeProject(data);

            } catch (error) {
                setError("Project niet gevonden");
            }

        };

        loadProject();



    }, [id]);

    async function removeProject(project) {


        try {
            await deleteProject(project.id);
            navigate("/projects", { state: { message: "Project verwijderd." } });
        } catch (error) {
            setError(error.message);
        }
    }

    if (error) {
        return <p role="alert">{error}</p>;
    }
    return <p role="status">Bezig…</p>;


}

