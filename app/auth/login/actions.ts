"use server"

import { getRoleRedirect } from "../getRoleRedirect"

export async function getRedirectAfterLogin(fallback: string): Promise<string> {
  return getRoleRedirect(fallback)
}
