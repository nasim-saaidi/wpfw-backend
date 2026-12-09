import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { useAuth } from "../../auth/AuthContext.jsx";

import { getBlog } from "../../api/blogs.js";

export default function BlogPage() {
    const{ blogId} = useParams();
    const [blog, setBlog] = useState(null);
    const [status, setStatus] = useState("loading");
    const { canEdit } = useAuth();


    useEffect(() => {
        const controller = new AbortController();
        setStatus("loading");
        getBlog(blogId, controller.signal)
        .then(data => {
            if (controller.signal.aborted) {
                return;
            }
            setBlog(data);
            setStatus("success");
        })
        .catch(error => {
            if(error.name !== "AbortError") {
            setStatus(error.status === 404 ? "notfound" : "error");
            }
        });
        return () => {
            controller.abort();
        };
    }, [blogId]);

    if(status === "loading") {
        return <p role="status">Blog laden...</p>
    }
    if(status === "error") {
        return <p role="alert">Ophalen mislukt</p>;
    }
    if(status === "notfound") {
        return <p>Blog niet gevonden.</p>
    }
    const year = blog.date.slice(0, 4)
    return (
        <article className="mx-auto max-w-3xl rounded-3xl border border-white/10 bg-white/5 p-8 shadow-2xl sm:p-12">
      <p className="mb-5 text-sm font-bold uppercase tracking-[0.25em] text-green-400">bloggegevens</p>
      <h1 className="mb-6 text-4xl font-black tracking-tight text-white sm:text-5xl">{blog.title}</h1>
      <p className="mb-6 font-black tracking-tight text-white ">{blog.date.replace("T", " ").slice(0, 16)}</p>
      <p className="mb-6 font-black tracking-tight text-white">{blog.content}</p>
      {/* {canEdit && (
              <p className="mb-10 text-lg text-slate-300">internalnotes <span className="font-semibold text-white">{blog.internalnotes}</span></p>
      )} */}
      <Link to="/blogs" className="inline-flex rounded-lg border border-green-400/60 px-5 py-3 font-semibold text-green-300 transition hover:bg-green-400 hover:text-slate-950">
        ← Terug naar bloggen
      </Link>
    </article>
    );
}