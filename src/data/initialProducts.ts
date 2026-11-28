import { Product, StudentInfo } from '../types/product';

export const STUDENT_INFO: StudentInfo = {
  name: 'Yulqi Aulia',
  nim: '1247050036',
  program: 'Teknik Informatika',
  university: 'UIN Sunan Gunung Djati Bandung',
  catalogTitle: 'Aulia Craft Studio',
  assignmentNote:
    'Katalog Produk Handmade & Craft — Component-Based UI Development (React, Vite & TypeScript)',
};

export const DEFAULT_CATEGORIES: string[] = [
  'Buket Kawat Bulu',
  'Gantungan Kunci',
  'Gelang Custom',
  'Charm & Aksesori',
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'craft-001',
    name: 'Buket Tulip Kawat Bulu Pastel',
    category: 'Buket Kawat Bulu',
    price: 85000,
    stockStatus: 'Tersedia',
    tag: 'Velvet Chenille & Wrapping Korea',
    description:
      'Buket 7 tangkai bunga tulip handmade dari kawat bulu velvet lembut bernuansa lilac dan peach. Dibungkus kertas cellophane matte tahan air, pita satin, dan kartu ucapan custom.',
  },
  {
    id: 'craft-002',
    name: 'Gantungan Kunci Manik Bunga Daisy',
    category: 'Gantungan Kunci',
    price: 24000,
    stockStatus: 'Tersedia',
    tag: 'Manik Pasir 4mm & Ring Alloy',
    description:
      'Gantungan kunci manik-manik kaca ukuran 4mm dirangkai manual membentuk pola bunga daisy ceria. Dilengkapi pengait lobster clasp anti-karat yang kokoh untuk tas atau kunci.',
  },
  {
    id: 'craft-003',
    name: 'Gelang Custom Inisial & Mutiara',
    category: 'Gelang Custom',
    price: 32000,
    stockStatus: 'Tersedia',
    tag: 'Tali Giok 1mm & Mutiara Sintetis',
    description:
      'Gelang simpul adjustable (lingkar 14–21 cm) menggunakan tali giok 1mm tahan air. Dapat dikustomisasi dengan manik huruf akrilik hingga 6 karakter dan aksen mutiara air tawar imitasi.',
  },
  {
    id: 'craft-004',
    name: 'Phone Charm Awan & Kupu-Kupu',
    category: 'Charm & Aksesori',
    price: 28000,
    stockStatus: 'Habis',
    tag: 'Senar Nylon & Liontin Resin',
    description:
      'Gantungan HP estetik bertema langit pastel dengan liontin kupu-kupu resin bening, manik bintang akrilik, dan rantai mutiara mini. Ringan serta kuat untuk pemakaian harian.',
  },
  {
    id: 'craft-005',
    name: 'Buket Mini Sunflower Kawat Bulu',
    category: 'Buket Kawat Bulu',
    price: 55000,
    stockStatus: 'Tersedia',
    tag: 'Kawat Bulu Tebal & Kertas Kraft',
    description:
      'Buket mini berisi 3 tangkai bunga matahari dari lilitan kawat bulu premium yang tidak mudah kempes dan awet selamanya. Cocok sebagai hadiah wisuda, ulang tahun, atau hampers.',
  },
  {
    id: 'craft-006',
    name: 'Bag Charm Pita Satin & Bintang',
    category: 'Charm & Aksesori',
    price: 38000,
    stockStatus: 'Habis',
    tag: 'Pita Grosgrain & Manik Kristal',
    description:
      'Aksesori gantung tas bergaya coquette dengan pita satin jahit tangan, manik kristal faceted berkilau, dan ring pengait bulat warna silver. Memberi sentuhan manis pada tote bag.',
  },
];
