"use client";

import { signInWithGoogle } from "@/lib/supabase/auth";

export default function LoginButton() {
  return (
    <button
      onClick={signInWithGoogle}
      className="px-4 py-2 bg-black text-white rounded"
    >
      Sign in with Google
    </button>
  );
}