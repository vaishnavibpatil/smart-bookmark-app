"use client";

import { useEffect } from "react";
import { supabase } from "@/lib/supabase/client";

export default function LoginPage() {
  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) {
        // already logged in → go to dashboard
        window.location.replace("/dashboard");
      }
    });
  }, []);

  const signInWithGoogle = async () => {
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/dashboard`,
      },
    });
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#f3f4f6",
      }}
    >
      <div
        style={{
          background: "#ffffff",
          padding: "40px",
          borderRadius: "12px",
          width: "100%",
          maxWidth: "400px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
          textAlign: "center",
        }}
      >
        <h1 style={{ fontSize: "28px", fontWeight: "700" }}>🔐 Login</h1>
        <p style={{ color: "#555", margin: "12px 0 24px" }}>
          Sign in to manage your bookmarks
        </p>

        <button
          onClick={signInWithGoogle}
          style={{
            width: "100%",
            background: "#000",
            color: "#fff",
            padding: "14px",
            borderRadius: "8px",
            fontSize: "16px",
            cursor: "pointer",
            border: "none",
          }}
        >
          Sign in with Google
        </button>
      </div>
    </div>
  );
}