import { Link } from "react-router";

export default function ProjectCard({ project }) {
  const year = project.date.slice(0, 4);
  return (
    <article className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-white/5 p-7 shadow-xl shadow-black/10 transition hover:-translate-y-1 hover:border-green-400/50 hover:bg-white/10">
      <div>
        <p className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-green-400">Project · {year} </p>
        <h3 className="mb-3 text-2xl font-bold tracking-tight text-white">{project.title}</h3>
        <p className="text-sm text-slate-400">Ontdek meer over deze project.</p>
      </div>
      <Link to={`/projects/${project.id}`} className="mt-10 inline-flex w-fit items-center rounded-lg bg-green-600 px-5 py-3 text-sm font-bold text-slate-950 transition group-hover:bg-green-300">
        Bekijk project <span aria-hidden="true" className="ml-3">→</span>
      </Link>
    </article>
  );
}