"use client";

import { useState } from "react";
import { createFeedAction } from "./actions";
import { AdminAuth } from "./components/AdminAuth";

const BACKEND_URL =
  process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:3001";

export default function AdminPage() {

  const [formData, setFormData] = useState({
    title: "",
    content: "",
    author: "",
    category: "general",
  });
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    try {
      const result = await createFeedAction(formData);

      if (!result.success) {
        throw new Error(result.error);
      }

      setStatus("success");
      setFormData({ title: "", content: "", author: "", category: "general" });

      // Reset success message after a few seconds
      setTimeout(() => setStatus("idle"), 3000);
    } catch (err) {
      setStatus("error");
      setErrorMessage(
        err instanceof Error ? err.message : "An unknown error occurred",
      );
    }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&display=swap');

        body {
          background: #f8f7f4;
          font-family: 'DM Sans', sans-serif;
          color: #1a1a1a;
          margin: 0;
          min-height: 100vh;
        }

        .container {
          max-width: 500px;
          margin: 60px auto;
          padding: 32px;
          background: #fff;
          border-radius: 12px;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);
          border: 1px solid #eeece8;
        }

        .title {
          font-size: 24px;
          font-weight: 700;
          margin-top: 0;
          margin-bottom: 24px;
          text-align: center;
        }

        .form-group {
          margin-bottom: 20px;
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .form-label {
          font-size: 14px;
          font-weight: 500;
          color: #555;
        }

        .form-input, .form-textarea, .form-select {
          width: 100%;
          padding: 12px 16px;
          border-radius: 8px;
          border: 1px solid #ddd;
          font-family: 'DM Sans', sans-serif;
          font-size: 15px;
          transition: border-color 0.2s, box-shadow 0.2s;
          box-sizing: border-box;
        }

        .form-input:focus, .form-textarea:focus, .form-select:focus {
          outline: none;
          border-color: #16a34a;
          box-shadow: 0 0 0 3px rgba(22, 163, 74, 0.1);
        }

        .form-textarea {
          resize: vertical;
          min-height: 100px;
        }

        .btn-submit {
          width: 100%;
          padding: 14px;
          background: #16a34a;
          color: white;
          border: none;
          border-radius: 8px;
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;
          transition: background 0.2s;
          font-family: 'DM Sans', sans-serif;
        }

        .btn-submit:hover {
          background: #15803d;
        }

        .btn-submit:disabled {
          background: #9ca3af;
          cursor: not-allowed;
        }

        .alert {
          padding: 12px 16px;
          border-radius: 8px;
          margin-bottom: 24px;
          font-size: 14px;
          font-weight: 500;
        }

        .alert--success {
          background: #dcfce7;
          color: #166534;
          border: 1px solid #bbf7d0;
        }

        .alert--error {
          background: #fee2e2;
          color: #991b1b;
          border: 1px solid #fecaca;
        }
      `}</style>

      <AdminAuth>
        <div className="container">
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "24px",
            }}
          >
            <h1 className="title" style={{ marginBottom: 0 }}>
              Publish New Feed
            </h1>
            <button
              onClick={() => {
                sessionStorage.removeItem("admin_auth");
                window.location.reload();
              }}
              style={{
                background: "none",
                border: "none",
                color: "#888",
                cursor: "pointer",
                fontWeight: 600,
                textDecoration: "underline",
              }}
            >
              Sign Out
            </button>
          </div>

          {status === "success" && (
            <div className="alert alert--success">
              ✅ Feed published successfully! It will appear instantly on the
              live feed.
            </div>
          )}

          {status === "error" && (
            <div className="alert alert--error">❌ {errorMessage}</div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label" htmlFor="title">
                Title
              </label>
              <input
                id="title"
                name="title"
                type="text"
                className="form-input"
                value={formData.title}
                onChange={handleChange}
                required
                placeholder="e.g. New Feature Launch!"
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="content">
                Content
              </label>
              <textarea
                id="content"
                name="content"
                className="form-textarea"
                value={formData.content}
                onChange={handleChange}
                required
                placeholder="What's the update?"
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="category">
                Category
              </label>
              <select
                id="category"
                name="category"
                className="form-select"
                value={formData.category}
                onChange={handleChange}
              >
                <option value="general">General</option>
                <option value="coaching">Coaching</option>
                <option value="update">Update</option>
                <option value="tip">Tip</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="author">
                Author Name
              </label>
              <input
                id="author"
                name="author"
                type="text"
                className="form-input"
                value={formData.author}
                onChange={handleChange}
                placeholder="e.g. Coach Sarah"
              />
            </div>

            <button
              type="submit"
              className="btn-submit"
              disabled={status === "loading"}
            >
              {status === "loading" ? "Publishing..." : "Publish Post"}
            </button>
          </form>
        </div>
      </AdminAuth>
    </>
  );
}
