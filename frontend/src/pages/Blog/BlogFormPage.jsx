import { useNavigate, useParams } from "react-router";
import BlogForm from "../../components/Blog/BlogForm.jsx";
import { getBlog, createBlog, updateBlog } from "../../api/blogs.js";
import { useEffect, useState } from "react";


export default function BlogFormPage() {
    const navigate = useNavigate();
    const { id } = useParams();
    const [blog, setBlog] = useState(undefined);
    const [error, setError] = useState("");
    const [busy, setBusy] = useState(false);


    useEffect(() => {

        async function loadBlog() {
            if (!id) return;
            setBusy(true);

            try {
                const blog = await getBlog(id);
                setBlog(blog);

            } catch (error) {
                if (error.status === 404) {
                    setError("Blog niet gevonden");
                } else {
                    setError(error.message);
                }

            } finally {
                setBusy(false);
            }
        }
        loadBlog();
    }, [id]);

    async function saveBlog(data) {
        setBusy(true);
        let outcome = id ? "Aangepast" : "aangemaakt";
        try {
            if (id) {
                await updateBlog(id, data)
            } else if (error !== "Blog niet gevonden"){
                await createBlog(data);
            }
            navigate("/blogs", { state: { message: "Blog " + outcome } })
        } catch (error) {
            setError(error.message)
        } finally {
            setBusy(false);
        }
    }


    return (

        <section>
            {error && <p role="alert">{error}</p>}


            {id && !blog && error !== "Blog niet gevonden" ?
                (
                    <p>Blog laden...</p>
                )
                :
                error !== "Blog niet gevonden" && (
                    <>
                        <h1>{id ? "Blog wijzigen" : "Nieuwe Blog"}</h1>

                        <BlogForm
                            blog={blog}
                            onSave={saveBlog}
                            onCancel={() => navigate("/blogs")}
                            busy={busy}
                        />
                    </>
                )}

        </section>
    );
}