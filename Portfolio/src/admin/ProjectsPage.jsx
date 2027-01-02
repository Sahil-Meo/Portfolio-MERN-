import React, { useEffect, useState } from "react";
import AdminLayout from "./AdminLayout";
import api from "../api/axios";
import {
  cx,
  CARD,
  BTN_PRIMARY,
  BTN_GHOST,
  BTN_BLOCK,
  TEXT_LINK,
  EYEBROW,
  PILL,
  TAG,
  H3,
  FIELD_TEXTAREA,
} from "../components/ui/classnames";
import {
  Plus,
  FolderOpen,
  Pencil,
  Trash2,
  ChevronLeft,
  ExternalLink,
  Code,
  Image,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Eye,
  X,
  Loader2,
} from "lucide-react";

/* Pill-shaped field wrapper — same focus pattern as the admin login form. */
const PILL_FIELD =
  "flex items-center rounded-full bg-bg-alt transition-colors duration-200 " +
  "outline outline-1 outline-brd hover:outline-brd-strong " +
  "focus-within:outline-2 focus-within:outline-accent";
const PILL_INPUT =
  "w-full bg-transparent px-[1.1rem] py-[0.8rem] text-[0.9375rem] text-ink " +
  "outline-none ring-0 border-none placeholder:text-muted placeholder:opacity-80 " +
  "rounded-full focus:outline-none focus:ring-0";

// Static card — no hover lift, shadow change, or border color change
const CARD_STATIC = CARD
  .replace("hover:border-brd-strong", "hover:border-brd")
  .replace("hover:-translate-y-[3px]", "hover:translate-y-0")
  .replace("hover:shadow-card-lg", "hover:shadow-none");

/* Compact ghost button used for card/detail row actions. */
const BTN_COMPACT =
  "inline-flex items-center justify-center gap-2 font-display text-sm px-4 py-2 " +
  "rounded-full border border-brd-strong text-ink cursor-pointer transition-all duration-200 " +
  "hover:-translate-y-0.5 hover:border-accent hover:text-accent-deep no-underline";
const BTN_COMPACT_DANGER =
  "inline-flex items-center justify-center gap-2 font-display text-sm px-4 py-2 " +
  "rounded-full border border-red-200 text-red-500 cursor-pointer transition-all duration-200 " +
  "hover:border-red-400 hover:bg-red-50 no-underline";

const EMPTY_FORM = {
  title:               "",
  category:            "",
  short_description:   "",
  image_url:           "",
  live_url:            "",
  github_url:          "",
  technologies:        [],
  sort_order:          0,
};

const errorText = (err) =>
  err?.response?.data?.errors?.[0]?.msg ??
  err?.response?.data?.message ??
  "Something went wrong";

export default function ProjectsPage() {
  const [projects,        setProjects]        = useState([]);
  const [loading,         setLoading]         = useState(true);
  const [submitting,      setSubmitting]      = useState(false);
  const [view,            setView]            = useState("list"); // 'list' | 'form' | 'detail'
  const [editingProject,  setEditingProject]  = useState(null);  // null = creating new
  const [selectedProject, setSelectedProject] = useState(null);   // project shown in detail view
  const [deleteConfirm,   setDeleteConfirm]   = useState(null);   // project pending delete
  const [toast,           setToast]           = useState(null);   // { message, type }
  const [formErrors,      setFormErrors]      = useState({});
  const [form,           setForm]            = useState(EMPTY_FORM);
  const [techInput,       setTechInput]       = useState("");

  /* ── Toast auto-dismiss ─────────────────────────────────────────── */
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3000);
    return () => clearTimeout(timer);
  }, [toast]);

  /* ── API integration ─────────────────────────────────────────────── */
  const fetchProjects = async () => {
    setLoading(true);
    try {
      const res = await api.get("/api/v1/projects");
      setProjects(res.data.data?.projects ?? []);
    } catch (err) {
      setToast({ message: errorText(err), type: "error" });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const createProject = async (data) => {
    const res = await api.post("/api/v1/projects", data);
    const project = res.data.data?.project;
    setProjects((prev) => [project, ...prev]);
    setToast({ message: "Project created", type: "success" });
  };

  const updateProject = async (id, data) => {
    const res = await api.put(`/api/v1/projects/${id}`, data);
    const project = res.data.data?.project;
    setProjects((prev) => prev.map((p) => (p._id === id ? project : p)));
    if (selectedProject?._id === id) setSelectedProject(project);
    setToast({ message: "Project updated", type: "success" });
  };

  const removeProject = async (id) => {
    await api.delete(`/api/v1/projects/${id}`);
    setProjects((prev) => prev.filter((p) => p._id !== id));
    setToast({ message: "Project deleted", type: "success" });
  };

  /* ── Navigation between views ────────────────────────────────────── */
  const openCreate = () => {
    setForm({ ...EMPTY_FORM, technologies: [] });
    setTechInput("");
    setFormErrors({});
    setEditingProject(null);
    setView("form");
  };

  const openEdit = (project) => {
    setForm({
      title:             project.title ?? "",
      category:          project.category ?? "",
      short_description: project.short_description ?? "",
      image_url:         project.image_url ?? "",
      live_url:          project.live_url ?? "",
      github_url:        project.github_url ?? "",
      technologies:      [...(project.technologies ?? [])],
      sort_order:        project.sort_order ?? 0,
    });
    setTechInput("");
    setFormErrors({});
    setEditingProject(project);
    setView("form");
  };

  const openDetail = (project) => {
    setSelectedProject(project);
    setView("detail");
  };

  const backToList = () => {
    setFormErrors({});
    setEditingProject(null);
    setSelectedProject(null);
    setView("list");
  };

  /* ── Technologies tag input ──────────────────────────────────────── */
  const addTechnologies = (raw) => {
    const incoming = raw
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);
    if (!incoming.length) return;
    setForm((f) => {
      const existing = new Set(f.technologies.map((t) => t.toLowerCase()));
      const merged = [...f.technologies];
      for (const tech of incoming) {
        if (!existing.has(tech.toLowerCase())) {
          merged.push(tech);
          existing.add(tech.toLowerCase());
        }
      }
      return { ...f, technologies: merged };
    });
    setTechInput("");
  };

  const removeTechnology = (tech) => {
    setForm((f) => ({
      ...f,
      technologies: f.technologies.filter((t) => t !== tech),
    }));
  };

  const handleTechKeyDown = (e) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      addTechnologies(techInput);
    }
  };

  /* ── Form helpers ────────────────────────────────────────────────── */
  const setField = (name, value) => {
    setForm((f) => ({ ...f, [name]: value }));
    setFormErrors((errs) => ({ ...errs, [name]: undefined }));
  };

  const validateForm = () => {
    const errors = {};
    if (!form.title.trim()) errors.title = "Title is required.";
    if (!form.category.trim()) errors.category = "Category is required.";
    if (form.short_description.trim().length < 10)
      errors.short_description = "Description must be at least 10 characters.";
    if (form.image_url.trim() && !form.image_url.trim().startsWith("http"))
      errors.image_url = "Image URL must start with http.";
    if (!form.live_url.trim()) errors.live_url = "Live URL is required.";
    else if (!form.live_url.trim().startsWith("http"))
      errors.live_url = "Live URL must start with http.";
    if (form.technologies.length < 1)
      errors.technologies = "Add at least one technology.";
    return errors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const errors = validateForm();
    if (Object.keys(errors).length) {
      setFormErrors(errors);
      return;
    }

    const payload = {
      title:             form.title.trim(),
      category:          form.category.trim(),
      short_description: form.short_description.trim(),
      image_url:         form.image_url.trim(),
      live_url:          form.live_url.trim(),
      github_url:        form.github_url.trim(),
      technologies:      form.technologies,
      sort_order:        Number(form.sort_order) || 0,
    };

    setSubmitting(true);
    try {
      if (editingProject) {
        await updateProject(editingProject._id, payload);
      } else {
        await createProject(payload);
      }
      backToList();
    } catch (err) {
      setToast({ message: errorText(err), type: "error" });
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteConfirm) return;
    setSubmitting(true);
    try {
      await removeProject(deleteConfirm._id);
      if (selectedProject?._id === deleteConfirm._id) backToList();
      setDeleteConfirm(null);
    } catch (err) {
      setToast({ message: errorText(err), type: "error" });
      setDeleteConfirm(null);
    } finally {
      setSubmitting(false);
    }
  };

  /* ── Field renderers ────────────────────────────────────────────── */
  const fieldError = (name) =>
    formErrors[name] ? (
      <p className="text-red-500 text-xs mt-1">{formErrors[name]}</p>
    ) : null;

  const renderPillInput = (name, placeholder, type = "text") => (
    <>
      <div className={PILL_FIELD}>
        <input
          id={`proj-${name}`}
          type={type}
          value={form[name]}
          placeholder={placeholder}
          onChange={(e) => setField(name, e.target.value)}
          className={PILL_INPUT}
        />
      </div>
      {fieldError(name)}
    </>
  );

  const fieldLabel = (name, text) => (
    <label
      htmlFor={`proj-${name}`}
      className="text-sm font-medium text-muted mb-1 block"
    >
      {text}
    </label>
  );

  /* ── Views ───────────────────────────────────────────────────────── */
  const renderList = () => (
    <>
      {/* Page header */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div className="flex items-center gap-3">
          <h1 className="font-display text-2xl text-ink">Projects</h1>
          <span className={PILL + " text-muted"}>
            {projects.length} projects
          </span>
        </div>
        <button className={BTN_PRIMARY + " flex items-center gap-2"} onClick={openCreate}>
          <Plus size={16} />
          Add Project
        </button>
      </div>

      {/* Loading skeletons */}
      {loading && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="animate-pulse rounded-card bg-bg-alt h-48"
            />
          ))}
        </div>
      )}

      {/* Empty state */}
      {!loading && projects.length === 0 && (
        <div className={CARD_STATIC + " bg-card"}>
          <div className="flex flex-col items-center justify-center py-16 gap-3">
            <FolderOpen size={48} className="text-accent opacity-40" />
            <h2 className={H3 + " text-ink"}>No projects yet</h2>
            <p className="text-muted text-sm">Add your first project</p>
            <button
              className={BTN_PRIMARY + " flex items-center gap-2 mt-2"}
              onClick={openCreate}
            >
              <Plus size={16} />
              Add Project
            </button>
          </div>
        </div>
      )}

      {/* Projects grid */}
      {!loading && projects.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {projects.map((project) => (
            <article key={project._id} className={cx(CARD_STATIC, "bg-card flex flex-col gap-3")}>
              {project.image_url ? (
                <img
                  src={project.image_url}
                  alt={project.title}
                  className="w-full aspect-[16/10] object-cover rounded-inner"
                />
              ) : (
                <div className="w-full aspect-[16/10] bg-bg-alt rounded-inner grid place-items-center">
                  <Image size={28} className="text-muted" />
                </div>
              )}

              {project.category && (
                <span className={cx(EYEBROW, "self-start uppercase")}>
                  {project.category}
                </span>
              )}

              <h2 className={H3 + " text-ink"}>{project.title}</h2>
              <p className="text-muted text-sm line-clamp-2">
                {project.short_description}
              </p>

              {project.technologies?.length > 0 && (
                <div className="flex flex-wrap gap-1">
                  {project.technologies.slice(0, 4).map((tech) => (
                    <span key={tech} className={TAG}>
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 4 && (
                    <span className="text-muted text-xs self-center">
                      +{project.technologies.length - 4} more
                    </span>
                  )}
                </div>
              )}

              <div className="flex flex-wrap items-center gap-4">
                {project.live_url && (
                  <a
                    href={project.live_url}
                    target="_blank"
                    rel="noreferrer"
                    className={TEXT_LINK}
                  >
                    Live Demo
                    <ExternalLink size={14} />
                  </a>
                )}
                {project.github_url && (
                  <a
                    href={project.github_url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-[0.35rem] text-muted text-[0.95rem] font-medium transition-colors duration-200 hover:text-ink no-underline"
                  >
                    Source
                    <Code size={14} />
                  </a>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2 mt-auto pt-2">
                <button className={BTN_COMPACT} onClick={() => openDetail(project)}>
                  <Eye size={14} />
                  View
                </button>
                <button className={BTN_COMPACT} onClick={() => openEdit(project)}>
                  <Pencil size={14} />
                  Edit
                </button>
                <button className={BTN_COMPACT_DANGER} onClick={() => setDeleteConfirm(project)}>
                  <Trash2 size={14} />
                  Delete
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </>
  );

  const renderForm = () => (
    <>
      {/* Page header */}
      <div className="flex items-center gap-4 mb-8">
        <button className={BTN_COMPACT} onClick={backToList}>
          <ChevronLeft size={16} />
        </button>
        <h1 className="font-display text-2xl text-ink">
          {editingProject ? "Edit Project" : "Add Project"}
        </h1>
      </div>

      <div className={CARD_STATIC + " bg-card"}>
        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              {fieldLabel("title", "Title")}
              {renderPillInput("title", "Project title")}
            </div>
            <div>
              {fieldLabel("category", "Category")}
              {renderPillInput("category", "e.g. MERN Application, WordPress Store")}
            </div>
          </div>

          <div>
            {fieldLabel("short_description", "Short Description")}
            <textarea
              id="proj-short_description"
              rows={3}
              required
              value={form.short_description}
              placeholder="Brief project overview"
              onChange={(e) => setField("short_description", e.target.value)}
              className={FIELD_TEXTAREA}
            />
            {fieldError("short_description")}
          </div>

          <div>
            {fieldLabel("image_url", "Image URL")}
            {renderPillInput("image_url", "https://... (thumbnail URL)")}
            {form.image_url.trim() && (
              <img
                src={form.image_url.trim()}
                alt="Thumbnail preview"
                className="mt-2 rounded-inner max-h-32 object-cover"
              />
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              {fieldLabel("live_url", "Live URL")}
              {renderPillInput("live_url", "https://...")}
            </div>
            <div>
              {fieldLabel("github_url", "GitHub URL")}
              {renderPillInput("github_url", "https://github.com/... (leave empty if private)")}
            </div>
          </div>

          <div>
            {fieldLabel("technologies", "Technologies")}
            <div className={PILL_FIELD}>
              <input
                id="proj-technologies"
                type="text"
                value={techInput}
                placeholder="Type a technology and press Enter"
                onChange={(e) => setTechInput(e.target.value)}
                onKeyDown={handleTechKeyDown}
                onBlur={() => addTechnologies(techInput)}
                className={PILL_INPUT}
              />
            </div>
            {fieldError("technologies")}
            {form.technologies.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-2">
                {form.technologies.map((tech) => (
                  <span
                    key={tech}
                    className={cx(TAG, "inline-flex items-center gap-1")}
                  >
                    {tech}
                    <button
                      type="button"
                      onClick={() => removeTechnology(tech)}
                      aria-label={`Remove ${tech}`}
                      className="text-muted hover:text-ink transition-colors duration-200"
                    >
                      <X size={12} />
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>

          <div>
            {fieldLabel("sort_order", "Display Order")}
            {renderPillInput("sort_order", "Display order (lower = first)", "number")}
          </div>

          <button
            type="submit"
            disabled={submitting}
            className={BTN_BLOCK + " disabled:opacity-50"}
          >
            {submitting ? "Saving…" : "Save Project"}
          </button>
        </form>
      </div>
    </>
  );

  const renderDetail = () => {
    const project = selectedProject;
    if (!project) return null;

    return (
      <>
        {/* Page header */}
        <div className="flex items-center gap-4 mb-8">
          <button className={BTN_COMPACT} onClick={backToList}>
            <ChevronLeft size={16} />
          </button>
          <h1 className="font-display text-2xl text-ink">{project.title}</h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Left column — media, tags, links */}
          <div className="flex flex-col gap-5">
            {project.image_url ? (
              <img
                src={project.image_url}
                alt={project.title}
                className="w-full aspect-[16/10] object-cover rounded-card"
              />
            ) : (
              <div className="w-full aspect-[16/10] bg-bg-alt rounded-card grid place-items-center">
                <Image size={40} className="text-muted" />
              </div>
            )}

            {project.technologies?.length > 0 && (
              <div className="flex flex-wrap gap-1">
                {project.technologies.map((tech) => (
                  <span key={tech} className={TAG}>
                    {tech}
                  </span>
                ))}
              </div>
            )}

            <div className="flex flex-wrap items-center gap-4">
              {project.live_url && (
                <a
                  href={project.live_url}
                  target="_blank"
                  rel="noreferrer"
                  className={TEXT_LINK}
                >
                  Live Demo
                  <ExternalLink size={14} />
                </a>
              )}
              {project.github_url && (
                <a
                  href={project.github_url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-[0.35rem] text-muted text-[0.95rem] font-medium transition-colors duration-200 hover:text-ink no-underline"
                >
                  Source
                  <Code size={14} />
                </a>
              )}
            </div>
          </div>

          {/* Right column — details card */}
          <div className={cx(CARD_STATIC, "bg-card flex flex-col gap-4")}>
            {project.category && (
              <span className={cx(EYEBROW, "self-start uppercase")}>
                {project.category}
              </span>
            )}
            <h2 className={H3 + " text-ink"}>{project.title}</h2>
            <p className="text-muted">{project.short_description}</p>

            <dl className="flex flex-col gap-2 text-sm">
              <div className="flex items-center justify-between gap-4">
                <dt className="text-muted">Display order</dt>
                <dd className="text-ink font-medium">{project.sort_order ?? 0}</dd>
              </div>
              {project.createdAt && (
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-muted">Created</dt>
                  <dd className="text-ink font-medium">
                    {new Date(project.createdAt).toLocaleString()}
                  </dd>
                </div>
              )}
              {project.updatedAt && (
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-muted">Updated</dt>
                  <dd className="text-ink font-medium">
                    {new Date(project.updatedAt).toLocaleString()}
                  </dd>
                </div>
              )}
            </dl>

            <div className="flex flex-wrap items-center gap-2 mt-auto pt-2">
              <button className={BTN_PRIMARY} onClick={() => openEdit(project)}>
                Edit
              </button>
              <button className={BTN_COMPACT_DANGER} onClick={() => setDeleteConfirm(project)}>
                <Trash2 size={14} />
                Delete
              </button>
            </div>
          </div>
        </div>
      </>
    );
  };

  return (
    <AdminLayout>
      {view === "list"   && renderList()}
      {view === "form"   && renderForm()}
      {view === "detail" && renderDetail()}

      {/* ── Delete confirmation dialog ──────────────────────────────── */}
      {deleteConfirm && (
        <div
          className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className={cx(CARD_STATIC, "bg-card w-full max-w-sm flex flex-col items-center text-center gap-3")}>
            <AlertTriangle size={40} className="text-accent" />
            <h2 className={H3 + " text-ink"}>Delete Project?</h2>
            <p className="text-muted text-sm">
              This will remove &lsquo;{deleteConfirm.title}&rsquo; from your portfolio.
              This action cannot be undone.
            </p>
            <div className="flex items-center justify-center gap-2 mt-2">
              <button className={BTN_GHOST} onClick={() => setDeleteConfirm(null)}>
                Cancel
              </button>
              <button
                className={BTN_COMPACT_DANGER}
                onClick={handleDelete}
                disabled={submitting}
              >
                {submitting
                  ? <Loader2 size={14} className="animate-spin" />
                  : <Trash2 size={14} />}
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Toast notification ──────────────────────────────────────── */}
      {toast && (
        <div
          className={
            CARD_STATIC +
            " fixed bottom-6 right-6 z-50 bg-card shadow-card-lg flex items-center gap-3"
          }
          role="status"
        >
          {toast.type === "success"
            ? <CheckCircle size={18} className="text-green-500 flex-none" />
            : <XCircle size={18} className="text-red-500 flex-none" />}
          <span className="text-sm text-ink">{toast.message}</span>
        </div>
      )}
    </AdminLayout>
  );
}
