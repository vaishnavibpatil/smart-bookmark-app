"use client";

import { supabase } from "@/lib/supabase/client";

export default function LogoutButton() {
  const logout = async () => {
    await supabase.auth.signOut();

    // force full reload so session clears everywhere
    window.location.href = "/login";
  };

  return (
    <button
      onClick={logout}
      className="px-4 py-2 rounded bg-gray-100 hover:bg-gray-200 text-sm"
    >
      Logout
    </button>
  );
}