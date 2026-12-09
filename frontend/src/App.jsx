import { Link, Route, Routes, useLocation  } from "react-router";
import { AuthProvider, useAuth } from "./auth/AuthContext.jsx";
import { useEffect } from "react";

import LoginPage from "./pages/LoginPage.jsx";
import RegisterPage from "./pages/RegisterPage.jsx";
import ProjectsPage from "./pages/Project/ProjectsPage.jsx";
import ProjectPage from "./pages/Project/ProjectPage.jsx";
import ProjectFormPage from "./pages/Project/ProjectFormPage.jsx";
import ProjectDeletePage from "./pages/Project/ProjectDeletePage.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import BlogsPage from "./pages/Blog/BlogsPage.jsx";
import BlogPage from "./pages/Blog/BlogPage.jsx";
import BlogFormPage from "./pages/Blog/BlogFormPage.jsx";
import BlogDeletePage from "./pages/Blog/BlogDeletePage.jsx";


function Layout() {
  const { user, authStatus, logout } = useAuth();
  const location = useLocation();

  useEffect(() => {
  if (location.pathname.startsWith("/blogs")) sessionStorage.setItem("lastSection", "/blogs");
  if (location.pathname.startsWith("/projects")) sessionStorage.setItem("lastSection", "/projects");
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b border-white/10 bg-slate-950/40">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-6">

          {location.pathname.startsWith("/projects") ?
            (
              <>
                <Link to="/projects" className="text-2xl font-black tracking-tight text-white">
                  Portfolio<span className="text-green-400">projects</span>
                </Link>

                <Link to="/blogs" className="text-2xl font-black tracking-tight text-white">
                  Portfolio <span className="text-green-400">Blogs</span>
                </Link>
              </>
            ) : (
          <>
            <Link to="/blogs" className="text-2xl font-black tracking-tight text-white">
              Portfolio <span className="text-green-400">Blogs</span>
            </Link>

            <Link to="/projects" className="text-2xl font-black tracking-tight text-white">
              Portfolio<span className="text-green-400">projects</span>
            </Link>
          </>
          )
          
          }

          

          
          <nav aria-label="Hoofdnavigatie" className="flex flex-wrap items-center gap-3">
            <Link to="/projects" className="rounded-full border border-white/15 px-5 py-2 text-sm font-medium text-slate-200 transition hover:border-green-400 hover:text-green-300">
              Alle projecten
            </Link>
            {authStatus === "ready" && (user ? <>
              <span className="break-all text-sm text-slate-300">{user.email} · {user.roles.join(", ")}</span>
              <button className="btn-secondary" onClick={logout}>Uitloggen</button>
            </> : <>
              <Link className="btn-secondary" to="/login">Inloggen</Link>
              <Link className="btn-secondary" to="/register">Registreren</Link>
            </>)}
          </nav>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-14">
        <Routes>
          <Route path="/" element={<ProjectsPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/projects/:projectId" element={<ProjectPage />} />
          <Route path="/blogs" element={<BlogsPage />} />
          <Route path="/blogs/:blogId" element={<BlogPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          <Route element={<ProtectedRoute allowedRoles={["Editor", "Admin"]} />}>
            <Route path="/projects/new" element={<ProjectFormPage />} />
            <Route path="/projects/:id/edit" element={<ProjectFormPage />} />
            <Route path="/projects/:id/delete" element={<ProjectDeletePage />} />
            <Route path="/blogs/new" element={<BlogFormPage />} />
            <Route path="/blogs/:id/edit" element={<BlogFormPage />} />
            <Route path="/blogs/:id/delete" element={<BlogDeletePage />} />
          </Route>


          <Route path="*" element={<p>Pagina niet gevonden.</p>} />
        </Routes>
      </main>

      <footer className="border-t border-white/10 px-6 py-6 text-center text-sm text-slate-500">
        wpfw opdracht 5
      </footer>
    </div>
  )

}

export default function App() {
  return <AuthProvider><Layout /></AuthProvider>
}
