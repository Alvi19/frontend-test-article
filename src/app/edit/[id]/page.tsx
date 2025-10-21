import ArticleForm from "@/components/ArticleForm";

export default function EditPage({ params }: { params: { id: string } }) {
  return (
    <main className="p-6 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Edit Article</h1>
      <ArticleForm articleId={parseInt(params.id)} />
    </main>
  );
}
