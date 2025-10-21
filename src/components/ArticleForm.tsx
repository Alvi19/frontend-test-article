"use client";

import React, { useState, useEffect } from "react";
import { api } from "@/utils/api";
import { useRouter } from "next/navigation";

interface Props {
  articleId?: number;
}

const ArticleForm: React.FC<Props> = ({ articleId }) => {
  const router = useRouter();
  const [form, setForm] = useState({
    title: "",
    content: "",
    category: "",
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  // ambil data kalau mode edit
  useEffect(() => {
    if (articleId) {
      api.get(`/article/${articleId}`).then((res) => {
        const { title, content, category } = res.data;
        setForm({ title, content, category });
      });
    }
  }, [articleId]);

  // validasi lokal
  const validateForm = (): string | null => {
    if (form.title.trim().length < 20)
      return "Title must be at least 20 characters";
    if (form.content.trim().length < 200)
      return "Content must be at least 200 characters";
    if (form.category.trim().length < 3)
      return "Category must be at least 3 characters";
    return null;
  };

  const handleSubmit = async (status: "Publish" | "Draft") => {
    const localError = validateForm();
    if (localError) {
      setMessage(localError);
      return;
    }

    setLoading(true);
    setMessage(null);

    try {
      const payload = {
        title: form.title,
        content: form.content,
        category: form.category,
        status: status,
      };

      if (articleId) {
        await api.put(`/article/${articleId}`, payload);
        setMessage("Article updated successfully!");
      } else {
        await api.post("/article", payload);
        setMessage("Article created successfully!");
      }

      setTimeout(() => router.push("/"), 1500);
    } catch (err: any) {
      console.error("Error:", err.response?.data || err.message);
      setMessage(`${err.response?.data?.error || "Failed to save article."}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card bg-base-100 shadow-md p-6">
      <h2 className="text-xl font-semibold mb-4">
        {articleId ? "Edit Article" : "Add New Article"}
      </h2>

      {/* TITLE */}
      <div className="form-control mb-4">
        <label className="label font-semibold">Title</label>
        <input
          type="text"
          placeholder="Enter at least 20 characters..."
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          className={`input input-bordered w-full ${
            form.title.length > 0 && form.title.length < 20
              ? "input-error"
              : "input-success"
          }`}
        />
        <label className="label justify-between">
          <span
            className={`label-text ${
              form.title.length < 20 ? "text-error" : "text-success"
            }`}
          >
            {form.title.length < 20
              ? `Need ${20 - form.title.length} more characters`
              : "Title looks good!"}
          </span>
          <span className="label-text-alt text-gray-400">
            {form.title.length}/20
          </span>
        </label>
      </div>

      {/* CONTENT */}
      <div className="form-control mb-4">
        <label className="label font-semibold">Content</label>
        <textarea
          placeholder="Minimum 200 characters..."
          value={form.content}
          onChange={(e) => setForm({ ...form, content: e.target.value })}
          className={`textarea textarea-bordered w-full h-48 ${
            form.content.length > 0 && form.content.length < 200
              ? "textarea-error"
              : "textarea-success"
          }`}
        />
        <label className="label justify-between">
          <span
            className={`label-text ${
              form.content.length < 200 ? "text-error" : "text-success"
            }`}
          >
            {form.content.length < 200
              ? `Need ${200 - form.content.length} more characters`
              : "Content is long enough!"}
          </span>
          <span className="label-text-alt text-gray-400">
            {form.content.length}/200
          </span>
        </label>
      </div>

      {/* CATEGORY */}
      <div className="form-control mb-4">
        <label className="label font-semibold">Category</label>
        <input
          type="text"
          placeholder="Enter category..."
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
          className={`input input-bordered w-full ${
            form.category.length > 0 && form.category.length < 3
              ? "input-error"
              : "input-success"
          }`}
        />
      </div>

      {/* ACTION BUTTONS */}
      <div className="flex gap-4">
        <button
          onClick={() => handleSubmit("Publish")}
          disabled={loading}
          className={`btn btn-primary ${loading ? "loading" : ""}`}
        >
          Publish
        </button>
        <button
          onClick={() => handleSubmit("Draft")}
          disabled={loading}
          className={`btn btn-secondary ${loading ? "loading" : ""}`}
        >
          Save as Draft
        </button>
      </div>

      {/* MESSAGE */}
      {message && (
        <div
          className={`alert mt-4 ${
            message.startsWith("")
              ? "alert-success"
              : message.startsWith("")
              ? "alert-warning"
              : "alert-error"
          }`}
        >
          <span>{message}</span>
        </div>
      )}
    </div>
  );
};

export default ArticleForm;
