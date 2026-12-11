import { useNavigate, useParams } from "react-router";
import { useEffect, useState } from "react";
import { getBlog, deleteBlog } from "../../api/blogs.js";



export default function BlogDeletePage() {
    const { id } = useParams();
    const [error, setError] = useState("");
    const navigate = useNavigate();
    const hasRun = useRef(false);


    useEffect(() => {

        async function loadBlog() {


            try {
                hasRun.current = true;
                const data = await getBlog(id);


                if (window.confirm(`Blog "${data.title}" verwijderen?`)) {
                    await removeBlog(data);

                } else {
                    navigate("/blogs")
                }



            } catch (error) {
                if (error.status === 404) {
                    setError("Blog niet gevonden");
                } else {
                    setError(error.message);
                }
            }

        };

        loadBlog();

    }, [id, navigate]);

    async function removeBlog(blog) {


        try {
            await deleteBlog(blog.id);
            navigate("/blogs", { state: { message: "Blog verwijderd." } });
        } catch (error) {
            setError(error.message);
        }
    }

    if (error) {
        return <p role="alert">{error}</p>;
    }
    return <p role="status">Bezig…</p>;


}

