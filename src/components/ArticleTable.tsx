"use client";

import React from "react";
import { Article } from "@/types/article";
import { useRouter } from "next/navigation";
import { api } from "@/utils/api";
import { FaEdit, FaTrash } from "react-icons/fa";

interface Props {
  articles: Article[];
  refresh: () => void;
}

const ArticleTable: React.FC<Props> = ({ articles, refresh }) => {
  const router = useRouter();

  const handleDelete = async (id: number) => {
    if (!confirm("Move this article to Trash?")) return;
    await api.delete(`/article/${id}`);
    refresh();
  };

  return (
    <div className="overflow-x-auto">
      <table className="table table-zebra w-full">
        <thead>
          <tr>
            <th>Title</th>
            <th>Category</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {articles.length === 0 ? (
            <tr>
              <td colSpan={3} className="text-center text-gray-500">
                No articles found.
              </td>
            </tr>
          ) : (
            articles.map((article) => (
              <tr key={article.id}>
                <td>{article.title}</td>
                <td>{article.category}</td>
                <td>
                  <div className="flex gap-2">
                    <button
                      className="btn btn-sm btn-primary"
                      onClick={() => router.push(`/edit/${article.id}`)}
                    >
                      <FaEdit />
                    </button>
                    <button
                      className="btn btn-sm btn-error"
                      onClick={() => handleDelete(article.id)}
                    >
                      <FaTrash />
                    </button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default ArticleTable;
