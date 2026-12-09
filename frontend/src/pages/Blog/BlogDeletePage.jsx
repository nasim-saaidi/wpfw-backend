import { useNavigate, useParams } from "react-router";
import { useEffect, useState } from "react";
import { getBlog, deleteBlog } from "../../api/blogs.js";



export default function BlogDeletePage() {
    const { id } = useParams();
    const [blog, setBlog] = useState(undefined);
    const [error, setError] = useState("");
    const [busy, setBusy] = useState(false);
    const navigate = useNavigate();


    useEffect(() => {
        let cancelled = false;

        async function loadBlog() {


            try {
                const data = await getBlog(id);

                await removeBlog(data);

            } catch (error) {
                setError("Blog niet gevonden");
            }

        };

        loadBlog();



    }, [id]);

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

