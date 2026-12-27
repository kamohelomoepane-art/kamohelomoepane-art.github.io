import { getEntry } from 'astro:content';
import { existsSync } from 'node:fs';
import { join } from 'node:path';

export async function getProfile() {
  const entry = await getEntry('profile', 'profile');
  if (!entry) throw new Error('Missing src/content/profile/profile.json');
  const p = entry.data;
  // The CV button only appears when the PDF really exists in the public folder.
  const cvExists = existsSync(join(process.cwd(), 'public', p.cvFile));
  return { ...p, cvExists };
}

export const statusOrder = ['Completed', 'In Progress', 'Planned'] as const;
