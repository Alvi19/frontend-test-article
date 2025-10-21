import React from "react";
import ArticleForm from "@/components/ArticleForm";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function EditPage({ params }: PageProps) {
  const { id } = await params;

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Edit Article #{id}</h1>
      <ArticleForm articleId={Number(id)} />
    </div>
  );
}
