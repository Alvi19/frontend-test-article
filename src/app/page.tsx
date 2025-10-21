"use client";

import React, { useEffect, useState } from "react";
import { api } from "@/utils/api";
import { Article } from "@/types/article";
import Tabs from "@/components/Tabs";
import ArticleTable from "@/components/ArticleTable";
import { useRouter } from "next/navigation";

const HomePage = () => {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<"publish" | "draft" | "trash">(
    "publish"
  );
  const [articles, setArticles] = useState<Article[]>([]);
  const [limit] = useState(10);
  const [offset, setOffset] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await api.get(`/article/${limit}/${offset}`);
      const data: Article[] = res.data;
      const normalized = data.map((a) => ({
        ...a,
        status: a.status.toLowerCase(),
      }));
      const filtered = normalized.filter((a) => a.status === activeTab);
      setArticles(filtered);
    } catch {
      setError("Failed to load articles");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [activeTab, offset]);

  return (
    <main className="p-6 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">All Posts</h1>
        <button
          className="btn btn-primary"
          onClick={() => router.push("/add-new")}
        >
          + Add New
        </button>
      </div>

      {/* Tabs */}
      <Tabs active={activeTab} onChange={(tab) => setActiveTab(tab as any)} />

      {/* Table */}
      <div className="mt-4 card bg-base-100 shadow-md p-4">
        {loading ? (
          <p className="text-gray-500">Loading...</p>
        ) : error ? (
          <p className="text-red-500">{error}</p>
        ) : (
          <ArticleTable articles={articles} refresh={fetchData} />
        )}
      </div>

      {/* Pagination */}
      <div className="flex justify-center gap-4 mt-6">
        <button
          className="btn btn-outline"
          onClick={() => setOffset((p) => Math.max(p - limit, 0))}
          disabled={offset === 0}
        >
          Prev
        </button>
        <button
          className="btn btn-outline"
          onClick={() => setOffset((p) => p + limit)}
        >
          Next
        </button>
      </div>
    </main>
  );
};

export default HomePage;
