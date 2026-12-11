import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  if (code) {
    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) return NextResponse.redirect(`${origin}/dashboard?verified=1`);
  }
  return NextResponse.redirect(`${origin}/login?message=Verification%20link%20invalid%20or%20expired.%20Please%20try%20again.`);
}
