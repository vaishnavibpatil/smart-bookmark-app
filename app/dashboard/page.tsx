import AddBookmarkForm from "@/components/AddBookmarkForm";
import BookmarkList from "@/components/BookmarkList";

export default function DashboardPage() {
  return (
    <main className="p-6 space-y-6">
      <h1 className="text-xl font-semibold">Dashboard</h1>
      <AddBookmarkForm />
      <BookmarkList />
    </main>
  );
}