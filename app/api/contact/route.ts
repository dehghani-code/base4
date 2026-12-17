import { NextResponse } from 'next/server';
import { saveInquiry } from '@/lib/db';

export const runtime = 'nodejs';

type Field = 'name' | 'email' | 'phone' | 'projectType' | 'location' | 'budget' | 'description';

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function asText(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}

export async function POST(request: Request) {
  let payload: Record<string, unknown>;

  try {
    payload = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 });
  }

  const name = asText(payload.name);
  const email = asText(payload.email);
  const phone = asText(payload.phone);
  const projectType = asText(payload.projectType);
  const location = asText(payload.location);
  const budget = asText(payload.budget);
  const description = asText(payload.description);

  const errors: Partial<Record<Field, string>> = {};

  if (name.length < 2) errors.name = 'Please enter your full name.';
  if (!emailPattern.test(email)) errors.email = 'Please enter a valid email address.';
  if (phone && phone.replace(/[^\d+]/g, '').length < 6) {
    errors.phone = 'Please enter a valid phone number.';
  }
  if (!projectType) errors.projectType = 'Please select a project type.';
  if (!location) errors.location = 'Please tell us where the project is.';
  if (!budget) errors.budget = 'Please select an estimated budget.';
  if (description.length < 20) {
    errors.description = 'Please describe your project in at least 20 characters.';
  }

  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ errors }, { status: 422 });
  }

  try {
    saveInquiry({ name, email, phone, projectType, location, budget, description });
  } catch (error) {
    console.error('Failed to store inquiry', error);
    return NextResponse.json(
      { error: 'We could not record your inquiry. Please try again.' },
      { status: 500 },
    );
  }

  return NextResponse.json({ ok: true });
}
