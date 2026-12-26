import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

// Membuat koneksi supabase untuk next.js Server.
export async function createClient() {
      // Mengambil cookies dari request pengguna.
      const cookieStore = await cookies();

      // Membuat Supabase Server Client.
      return createServerClient(
            process.env.NEXT_PUBLIC_SUPABASE_URL!,
            process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
            {
                  cookies: {
                        //membaca cookies sesi pengguna.
                        getAll() {
                              return cookieStore.getAll();
                        },

                        // Menyimpan perubahan cookies sesi.
                        setAll(cookiesToSet) {
                              try {
                                    cookiesToSet.forEach(
                                          ({ name, value, options }) => {
                                                cookieStore.set(
                                                      name,
                                                      value,
                                                      options,
                                                );
                                          },
                                    );
                              } catch {
                                    // Server Component tidak selalu dapat mengubah cookies.
                                    // Pembaruan sesi akan ditangani melalui proxy.
                              }
                        },
                  },
            },
      );
}
