"use client";

import React, { useState, useEffect } from "react";
import { api } from "@/utils/api";
import { Article } from "@/types/article";

const PreviewPage = () => {
  const [articles, setArticles] = useState<Article[]>([]);
  const [page, setPage] = useState(0);
  const limit = 5;

  useEffect(() => {
    api.get(`/article/${limit}/${page * limit}`).then((res) => {
      const data = res.data.map((a: Article) => ({
        ...a,
        status: a.status.toLowerCase(),
      }));
      setArticles(data.filter((a: Article) => a.status === "publish"));
    });
  }, [page]);

  return (
    <main className="p-6 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Preview Published Articles</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {articles.map((a) => (
          <div key={a.id} className="card bg-base-100 shadow-md p-6">
            <h2 className="text-xl font-semibold mb-2">{a.title}</h2>
            <p className="text-sm text-gray-500 mb-2">{a.category}</p>
            <p>{a.content}</p>
          </div>
        ))}
      </div>

      <div className="flex justify-center gap-4 mt-6">
        <button
          onClick={() => setPage((p) => Math.max(p - 1, 0))}
          className="btn btn-outline"
        >
          Prev
        </button>
        <button
          onClick={() => setPage((p) => p + 1)}
          className="btn btn-outline"
        >
          Next
        </button>
      </div>
    </main>
  );
};

export default PreviewPage;
