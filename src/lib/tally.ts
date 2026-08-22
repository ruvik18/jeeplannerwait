import { randomUUID } from "crypto";

const TALLY_FORM_ID = process.env.TALLY_FORM_ID ?? "Y57vdz";

// Tally maps responses by groupUuid (same as the input id in the live form).
const TALLY_NAME_FIELD_ID =
  process.env.TALLY_NAME_FIELD_ID ?? "776b0770-e530-45d7-9a59-35f615962fe9";
const TALLY_EMAIL_FIELD_ID =
  process.env.TALLY_EMAIL_FIELD_ID ?? "b6d3c166-518d-40d8-aa20-5a4f6b6b5601";

type TallySubmitInput = {
  name: string;
  email: string;
};

type TallySubmitResult =
  | { ok: true; submissionId: string }
  | { ok: false; error: string };

type TallyErrorResponse = {
  message?: string;
  errors?: Array<{ message?: string; field?: string }>;
};

export async function submitToTally({
  name,
  email,
}: TallySubmitInput): Promise<TallySubmitResult> {
  const response = await fetch(
    `https://api.tally.so/forms/${TALLY_FORM_ID}/respond`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        sessionUuid: randomUUID(),
        respondentUuid: randomUUID(),
        isCompleted: true,
        responses: {
          [TALLY_NAME_FIELD_ID]: name,
          [TALLY_EMAIL_FIELD_ID]: email,
        },
      }),
    },
  );

  const data = (await response.json()) as
    | { submissionId?: string }
    | TallyErrorResponse;

  if (!response.ok) {
    const errorBody = data as TallyErrorResponse;
    const detail =
      errorBody.errors?.[0]?.message ??
      errorBody.message ??
      "Unable to save your signup. Please try again.";

    return { ok: false, error: detail };
  }

  if (!("submissionId" in data) || !data.submissionId) {
    return {
      ok: false,
      error: "Unable to save your signup. Please try again.",
    };
  }

  return { ok: true, submissionId: data.submissionId };
}
