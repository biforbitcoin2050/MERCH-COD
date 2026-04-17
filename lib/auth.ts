import { cookies } from "next/headers";

export const AUTH_COOKIE = "merch_cod_auth";

export async function isAuthed() {
  const jar = await cookies();
  return jar.get(AUTH_COOKIE)?.value === "1";
}
