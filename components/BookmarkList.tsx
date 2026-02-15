"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase/client";

export default function BookmarkList({
  refreshRef,
}: {
  refreshRef: React.MutableRefObject<() => void>;
}) {
  const [bookmarks, setBookmarks] = useState<any[]>([]);

  const fetchBookmarks = async () => {
    const { data } = await supabase
      .from("bookmarks")
      .select("*")
      .order("created_at", { ascending: false });

    if (data) setBookmarks(data);
  };

  refreshRef.current = fetchBookmarks;

  useEffect(() => {
    fetchBookmarks();
  }, []);

  const deleteBookmark = async (id: string) => {
    setBookmarks((prev) => prev.filter((b) => b.id !== id));
    await supabase.from("bookmarks").delete().eq("id", id);
  };

  return (
    <>
      {bookmarks.map((b) => (
        <div key={b.id} className="card">
          <div>
            <strong>{b.title}</strong>
            <br />
            <a href={b.url} target="_blank">{b.url}</a>
          </div>

          <button
            className="delete-btn"
            onClick={() => deleteBookmark(b.id)}
          >
            Delete
          </button>
        </div>
      ))}
    </>
  );
}