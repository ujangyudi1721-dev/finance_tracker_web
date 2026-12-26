import { createClient } from "@/lib/supabase/server";

// Mengambil seluruh data rumah tangga
// dan transaksi dari supabase.
export async function getDashboardData() {
      const supabase = await createClient();

      // 1. Memeriksa pengguna yang sedang login.
      const {
            data: { user },
            error: userError,
      } = await supabase.auth.getUser();

      if (userError || !user) {
            throw new Error("Pengguna belum login.");
      }

      // 2. Mengambil keanggotaan rumah tangga pengguna.
      const { data: memberships, error: membershipError } = await supabase
            .from("household_members")
            .select("household_id, role, display_name")
            .eq("user_id", user.id);
}
if (membershipError) {
      throw new Error(
            `Gagal mengambil data keanggotaan: ${membership.message}`,
      );
}

if (!memberships || memberships.length === 0) {
      throw new Error("Pengguna belum terdaftar dalam rumah tangga.");
}

// Untuk tahap awal, satu akun harus memiliki satu rumah tangga.
if (membership.length > 1) {
      throw new Error(
            "Pengguna memiliki lebih dari satu rumah tangga. Pemilihan rumah tangga perlu ditentukan.",
      );
}

const householdId = memberships[0].household_id;

// 3. Mengambil informasi rumah tangga.
const { data: household, error: householdError } = await supabase
      .from("households")
      .select("id, name")
      .eq("id", householdId)
      .single();

if (householdError || !household) {
      throw new Error(" Gagal mengambil data rumah tangga.");
}

// 4. Mengambil seluruh rekening rumah tangga.
