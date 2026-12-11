import { useNavigate, useParams } from "react-router";
import { useEffect, useState, useRef } from "react";
import { getProject, deleteProject } from "../../api/projects.js";



export default function ProjectDeletePage() {
    const { id } = useParams();
    const [error, setError] = useState("");
    const navigate = useNavigate();
    const hasRun = useRef(false);

    useEffect(() => {


        async function loadProject() {
            if (hasRun.current) return;
            hasRun.current = true;

            try {
                const data = await getProject(id);



                if (window.confirm(`Project "${data.title}" verwijderen?`)) {
                    await removeProject(data);


                } else {
                    navigate("/projects")
                }



            } catch (error) {

                if (error.status === 404) {
                    setError("Project niet gevonden");
                } else {
                    setError(error.message);
                }
            }

        };

        loadProject();





    }, [id, navigate]);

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

