'use server';

import { redirect } from 'next/navigation';
import { clearSessionCookie } from './auth';

/** Server Action bound directly to the Navbar's logout <form>, so logging
 *  out needs no client-side JavaScript or fetch call at all. */
export async function logout(_formData: FormData): Promise<void> {
  clearSessionCookie();
  redirect('/');
}
