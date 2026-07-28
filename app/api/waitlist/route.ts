import { NextRequest, NextResponse } from "next/server";
import { getSupabaseServerClient } from "@/lib/supabase";
import { isValidEmail } from "@/lib/validate";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
    const building = typeof body.building === "string" ? body.building.trim().slice(0, 500) : null;
    const projectType = typeof body.projectType === "string" ? body.projectType.trim().slice(0, 100) : null;

    if (!isValidEmail(email)) {
      return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
    }

    const supabase = getSupabaseServerClient();

    const { error } = await supabase.from("waitlist").insert({
      email,
      building,
      project_type: projectType,
    });

    if (error) {
      if (error.code === "23505") {
        return NextResponse.json({ error: "That email is already on the waitlist." }, { status: 409 });
      }
      console.error("Supabase insert error:", error.message);
      return NextResponse.json({ error: "Something went wrong. Try again." }, { status: 500 });
    }

    return NextResponse.json({ success: true }, { status: 201 });
  } catch (err) {
    console.error("Waitlist route error:", err);
    return NextResponse.json({ error: "Something went wrong. Try again." }, { status: 500 });
  }
}
