"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase/client";

export default function AddBookmarkForm({ onAdded }: { onAdded: () => void }) {
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");

  const add = async (e: React.FormEvent) => {
    e.preventDefault();

    const { data } = await supabase.auth.getUser();
    if (!data.user) return;

    await supabase.from("bookmarks").insert({
      title,
      url,
      user_id: data.user.id,
    });

    setTitle("");
    setUrl("");
    onAdded();
  };

  return (
    <form onSubmit={add}>
      <input
        placeholder="Bookmark title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        placeholder="https://example.com"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
      />
      <button className="add-btn">Add Bookmark</button>
    </form>
  );
}