"use client";

import { useRef } from "react";
import AddBookmarkForm from "@/components/AddBookmarkForm";
import BookmarkList from "@/components/BookmarkList";
import LogoutButton from "@/components/LogoutButton";

export default function DashboardPage() {
  const refreshRef = useRef<() => void>(() => {});

  return (
    <div className="container">
      <div className="header">
        <h1>📌 My Bookmarks</h1>
        <LogoutButton />
      </div>
<div className="form-section">
  <AddBookmarkForm onAdded={() => refreshRef.current()} />
</div>

<BookmarkList refreshRef={refreshRef} />
    </div>
  );
}