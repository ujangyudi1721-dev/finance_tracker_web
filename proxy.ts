import { type NextRequest } from "next/server";
import { updateSession } from "./lib/supabase/proxy";

// Proxy untuk setiap request aplikasi.
export async function proxy(request: NextRequest) {
      return await updateSession(request);
}

// Mengecualikan file statis dari pemeriksaan sesi.
export const config = {
      matcher: [
            "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
      ],
};
