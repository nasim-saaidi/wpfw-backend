import { useNavigate, useParams } from "react-router";
import BlogForm from "../../components/Blog/BlogForm.jsx";
import { getBlog, createBlog, updateBlog } from "../../api/blogs.js";
import { useEffect, useState } from "react";


export default function BlogFormPage() {
    const navigate = useNavigate();
    const { id } = useParams();
    const [blog, setBlog] = useState(undefined);
    const [error, setError] = useState("");
    const [busy, setBusy] = useState(false)


    useEffect(() => {

        async function loadBlog() {
            if (!id) return;
            try {
                const blog = await getBlog(id);
                setBlog(blog);

            } catch (error) {
                setError("Blog niet gevonden");
            } finally {
                setBusy(false);
            }
        }
        loadBlog();
    }, [id]);

    async function saveBlog(data) {
        setBusy(true);
        try {
            if (id) {
                await updateBlog(id, data)
            } else {
                await createBlog(data);
            }
            navigate("/blogs")
        } catch (error) {
            setError(error.message)
        } finally {
            setBusy(false);
        }
    }


    return (

        <section>
            {error && <p role="alert">{error}</p>}

            <h1>{id ? "Blog wijzigen" : "Nieuw blog"}</h1>

            {id && !blog && !error ? (<p>Blog laden...</p>)
                : (
                    <BlogForm
                        blog={blog}
                        onSave={saveBlog}
                        onCancel={() => navigate("/blogs")}
                        busy={busy}
                    />)
            }

        </section>
    );
}