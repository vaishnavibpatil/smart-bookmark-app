import { supabase } from "./client";

export async function signInWithGoogle() {
  const { error } = await supabase.auth.signInWithOAuth({
    provider: "google",
  });

  if (error) {
    console.error(error.message);
  }
}

export async function signOut() {
  await supabase.auth.signOut();
}