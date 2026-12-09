import { useEffect, useState } from "react";
import BlogCard from "../../components/Blog/BlogCard.jsx";
import { useAuth } from "../../auth/AuthContext.jsx";
import { getBlogs, createBlog, updateBlog, deleteBlog } from "../../api/blogs.js";
import { useNavigate } from "react-router";
import { useLocation } from "react-router";


export default function BlogsPage() {
    const { canEdit } = useAuth();
    const [blogs, setBlogs] = useState([]);
    const [status, setStatus] = useState("loading");
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");
    const [editing, setEditing] = useState(undefined);
    const [busy, setBusy] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();
    const [outermessage, setouterMessage] = useState(location.state?.message ?? "");
    
    


    async function loadBlogs(signal) {
        const data = await getBlogs(signal);
        if (signal?.aborted) {
            return;
        }
        setBlogs(data);
        if (data.length > 0) {

            setStatus("success")
        } else {
            setStatus("empty")
        }
    }

    useEffect(() => {
        navigate("/blogs", { replace: true, state: null });
        const controller = new AbortController();
        loadBlogs(controller.signal).catch((error) => {
            if (error.name !== "AbortError") {
                setError(error.message);
                setStatus("error");
            }
        });
        return () => {
            controller.abort();
        };
    }, []);


    async function saveBlog(blog) {
        setBusy(true);
        setError("");
        setMessage("");
        try {
            if (editing) {
                await updateBlog(editing.id, blog);
            } else {
                console.log("createblog is aangroepen")
                await createBlog(blog);
            }

            setEditing(undefined);
            await loadBlogs();
            setMessage("Blog opgeslagen");
        } catch (error) {
            setError(error.message);
        } finally {
            setBusy(false);
        }
    }



    return (<section aria-label="Blogs" >
        <div className="mb-10 max-w-2x1">
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-green-400">Mijn bloggencollectie</p>
            <h1 className="mb-4 text-4xl font-black tracking-tight text-white sm:text-5xl">Hier zie je al mijn bloggen die ik gemaakt heb</h1>
            <p className="text-lg leading-relaxed text-slate-400">Kies een blog en bekijk de details.</p>
        </div>
        
{outermessage && <p role="status">{outermessage}</p>}

        {error && <p role="alert">{error}</p>}
        {
            canEdit && (
                <>
                    <button
                        className="btn-primary"
                        onClick={() => navigate("/blogs/new")}
                        disabled={busy}
                    >
                        Nieuwe Blog
                    </button>


                </>
            )
        }

        {status === "loading" && <p role="status">Bloggen laden…</p>}
        {status === "error" && <p>De lijst is niet beschikbaar.</p>}
        
        {status === "empty" && <p>Er zijn nog geen bloggen.</p>}

        {
            status === "success" && (
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {blogs.map((blog) => (
                        <div key={blog.id} className="grid content-start gap-2">
                            <BlogCard blog={blog} />
                            {canEdit && (
                                <div className="actions">
                                    <button
                                        className="btn-secondary"

                                        
                                        onClick={() => navigate(`/blogs/${blog.id}/edit`)}
                                        disabled={busy}
                                    >
                                        wijzigen
                                    </button>
                                    <button
                                        className="btn-secondary"
                                        onClick={ () => {
                                            if (window.confirm(`Blog "${blog.title}" verwijderen?`)) {
                                            navigate(`/blogs/${blog.id}/delete`);
                                            } else {
                                               navigate("/blogs")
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