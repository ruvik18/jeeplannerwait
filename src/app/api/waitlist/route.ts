import { submitToTally } from "@/lib/tally";

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { name?: string; email?: string };
    const name = body.name?.trim() ?? "";
    const email = body.email?.trim().toLowerCase();

    if (!email || !isValidEmail(email)) {
      return Response.json(
        { error: "Please enter a valid email address." },
        { status: 400 },
      );
    }

    const result = await submitToTally({ name, email });

    if (!result.ok) {
      return Response.json({ error: result.error }, { status: 502 });
    }

    return Response.json(
      {
        message: "Thanks for joining! We'll be in touch soon.",
        submissionId: result.submissionId,
      },
      { status: 201 },
    );
  } catch {
    return Response.json(
      { error: "Unable to connect. Please try again." },
      { status: 500 },
    );
  }
}
