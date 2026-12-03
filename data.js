// Data simulasi produk Kantin Sekolah (bebas data sensitif)
const MENU_ITEMS = [
  {
    id: 1,
    name: "Nasi Goreng Telur Mata Sapi",
    category: "Makanan Berat",
    price: 12000,
    available: true,
    prepTime: "5–7 menit",
    portion: "1 Piring Standar (320 gr)",
    ingredients: "Nasi putih, telur ayam, sayuran wortel & sawi, kecap manis, kerupuk.",
    description: "Nasi goreng hangat bergizi dengan tambahan sayuran segar dan telur mata sapi.",
    color: "#fef3c7",
    accent: "#d97706"
  },
  {
    id: 2,
    name: "Soto Ayam Kuah Bening",
    category: "Makanan Berat",
    price: 13000,
    available: true,
    prepTime: "4–6 menit",
    portion: "1 Mangkuk + Nasi",
    ingredients: "Suwiran dada ayam, soun, kol, tauge, kuah kaldu rempah, jeruk nipis.",
    description: "Soto ayam kuah bening rendah lemak, cocok untuk makan siang jam istirahat kedua.",
    color: "#dcfce7",
    accent: "#15803d"
  },
  {
    id: 3,
    name: "Roti Bakar Cokelat Keju",
    category: "Camilan",
    price: 7000,
    available: true,
    prepTime: "3–5 menit",
    portion: "2 Tangkap Potong",
    ingredients: "Roti tawar gandum, meses cokelat, keju parut, margarin.",
    description: "Roti panggang renyah di luar dan lembut di dalam untuk pengganjal lapar istirahat pagi.",
    color: "#ffedd5",
    accent: "#c2410c"
  },
  {
    id: 4,
    name: "Risoles Sayur & Ayam (Isi 2)",
    category: "Camilan",
    price: 5000,
    available: true,
    prepTime: "2 menit",
    portion: "2 Buah + Saus Tomat",
    ingredients: "Kulit dadar tipis, isian wortel, kentang, dan suwiran ayam.",
    description: "Gorengan camilan favorit siswa dengan isian sayur dan ayam yang gurih.",
    color: "#fef9c3",
    accent: "#a16207"
  },
  {
    id: 5,
    name: "Es Jeruk Peras Murni",
    category: "Minuman",
    price: 5000,
    available: true,
    prepTime: "2 menit",
    portion: "Gelas 350 ml",
    ingredients: "Jeruk peras segar, sedikit gula tebu, air matang, es batu.",
    description: "Minuman segar sumber vitamin C tanpa pemanis buatan.",
    color: "#ffedd5",
    accent: "#ea580c"
  },
  {
    id: 6,
    name: "Air Mineral Botol 600ml",
    category: "Minuman",
    price: 4000,
    available: true,
    prepTime: "Langsung Ambil",
    portion: "Botol 600 ml",
    ingredients: "Air mineral pegunungan tersegel higienis.",
    description: "Pilihan hidrasi sehat untuk menemani aktivitas belajar di sekolah.",
    color: "#e0f2fe",
    accent: "#0284c7"
  },
  {
    id: 7,
    name: "Mie Goreng Spesial Kantin",
    category: "Makanan Berat",
    price: 10000,
    available: false,
    prepTime: "6 menit",
    portion: "1 Piring",
    ingredients: "Mie telur, sawi hijau, bakso ayam, bumbu racikan kantin.",
    description: "Mie goreng gurih dengan topping bakso ayam (stok simulasi habis sementara).",
    color: "#fee2e2",
    accent: "#dc2626"
  },
  {
    id: 8,
    name: "Jus Alpukat Segar",
    category: "Minuman",
    price: 8000,
    available: true,
    prepTime: "3–4 menit",
    portion: "Gelas 350 ml",
    ingredients: "Buah alpukat matang, susu kental manis cokelat, air es.",
    description: "Jus buah kental yang mengenyangkan dan menyegarkan.",
    color: "#dcfce7",
    accent: "#16a34a"
  }
];

function getMenuIllustration(item, size = 84) {
  return `
    <svg width="${size}" height="${size}" viewBox="0 0 100 100" aria-hidden="true">
      <circle cx="50" cy="50" r="44" fill="${item.color}" stroke="${item.accent}" stroke-width="3"/>
      <path d="M26 56 H74 C72 72 62 78 50 78 C38 78 28 72 26 56 Z" fill="${item.accent}"/>
      <ellipse cx="50" cy="55" rx="24" ry="6" fill="#ffffff" opacity="0.85"/>
      <path d="M38 38 Q42 28 38 22 M50 35 Q54 25 50 19 M62 38 Q66 28 62 22"
            stroke="${item.accent}" stroke-width="3" fill="none" stroke-linecap="round"/>
    </svg>
  `;
}