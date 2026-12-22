/** "6281234567890" -> "+62 812 3456 7890" for display; links keep the raw digits. */
export function formatPhone(digits: string) {
  const cc = digits.startsWith("62") ? "62" : digits.slice(0, 2);
  const rest = digits.slice(cc.length);
  const groups = [rest.slice(0, 3), ...(rest.slice(3).match(/.{1,4}/g) ?? [])].filter(Boolean);
  return `+${cc} ${groups.join(" ")}`;
}

/** 1500000 -> "Rp. 1.500.000,-", the format used in the Nona Rangkai Canva template. */
export function formatPrice(rupiah: number) {
  return `Rp. ${rupiah.toLocaleString("id-ID")},-`;
}
