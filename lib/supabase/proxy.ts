
import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

// Memperbarui sesi autentikasi Supabase.
export async function updateSession(request: NextRequest) {
  // Menyiapkan response awal.
  let supabaseResponse = NextResponse.next({
    request,
  });

  // Membuat koneksi Supabase untuk request ini.
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        // Membaca cookies dari request.
        getAll() {
          return request.cookies.getAll();
        },

        // Memperbarui cookies sesi.
        setAll(cookiesToSet, headers) {
          cookiesToSet.forEach(({ name, value }) => {
            request.cookies.set(name, value);
          });

          // Membuat response baru dengan request yang diperbarui.
          supabaseResponse = NextResponse.next({
            request,
          });

          // Mengirim cookies terbaru ke browser.
          cookiesToSet.forEach(({ name, value, options }) => {
            supabaseResponse.cookies.set(name, value, options);
          });

          // Meneruskan header tambahan dari Supabase.
          if (headers) {
            Object.entries(headers).forEach(([name, value]) => {
              supabaseResponse.headers.set(name, value);
            });
          }
        },
      },
    }
  );

  // Memvalidasi token dan memperbarui sesi bila diperlukan.
  await supabase.auth.getClaims();

  return supabaseResponse;
}
