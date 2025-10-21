import ArticleForm from "@/components/ArticleForm";

export default function AddNewPage() {
  return (
    <main className="p-6 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Add New Article</h1>
      <ArticleForm />
    </main>
  );
}
