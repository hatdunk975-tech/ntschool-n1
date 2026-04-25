export interface Book {
  id: string;
  name: string;
  link: string;
  author?: string;
  category: "Mumtoz" | "Zamonaviy" | "Ertak" | "Jahon";
  coverColor?: string;
}

export const BOOKS: Book[] = [
  { id: "1", name: "Alpomish", author: "O'zbek xalq dostoni", link: "https://ziyouz.uz/dostonlar/alpomish/", category: "Mumtoz", coverColor: "from-blue-600/20 to-indigo-600/20" },
  { id: "2", name: "Zumrad va Qimmat", author: "O'zbek xalq ertagi", link: "https://ziyouz.uz/ertaklar/zumrad-va-qimmat/", category: "Ertak", coverColor: "from-emerald-600/20 to-teal-600/20" },
  { id: "3", name: "Boy ila xizmatchi", author: "Hamza Hakimzoda Niyoziy", link: "https://ziyouz.uz/ertaklar/boy-ila-xizmatchi/", category: "Mumtoz", coverColor: "from-amber-600/20 to-orange-600/20" },
  { id: "4", name: "O'tkan kunlar", author: "Abdulla Qodiriy", link: "https://ziyouz.uz/romanlar/otkan-kunlar/", category: "Mumtoz", coverColor: "from-rose-600/20 to-pink-600/20" },
  { id: "5", name: "Mehrobdan chayon", author: "Abdulla Qodiriy", link: "https://ziyouz.uz/romanlar/mehrobdan-chayon/", category: "Mumtoz", coverColor: "from-violet-600/20 to-purple-600/20" },
  { id: "6", name: "Kecha va kunduz", author: "Cho'lpon", link: "https://ziyouz.uz/romanlar/kecha-va-kunduz/", category: "Mumtoz", coverColor: "from-sky-600/20 to-cyan-600/20" },
  { id: "7", name: "Sariq devni minib", author: "Xudoyberdi To'xtaboyev", link: "https://ziyouz.uz/qissalar/sariq-devni-minib/", category: "Zamonaviy", coverColor: "from-yellow-600/20 to-orange-600/20" },
  { id: "8", name: "Shum bola", author: "G'afur G'ulom", link: "https://pdfbox.uz/books/uzbek/12988-gafur-gulom-shum-bola", category: "Zamonaviy", coverColor: "from-blue-500/20 to-sky-500/20" },
  { id: "9", name: "Ufq", author: "Said Ahmad", link: "https://ziyouz.uz/romanlar/ufq/", category: "Zamonaviy", coverColor: "from-slate-600/20 to-zinc-600/20" },
  { id: "10", name: "Ikki eshik orasi", author: "O'tkir Hoshimov", link: "https://ziyouz.uz/romanlar/ikki-eshik-orasi/", category: "Zamonaviy", coverColor: "from-indigo-600/20 to-violet-600/20" },
  { id: "11", name: "Dunyoning ishlari", author: "O'tkir Hoshimov", link: "https://ziyouz.uz/qissalar/dunyoning-ishlari/", category: "Zamonaviy", coverColor: "from-teal-600/20 to-green-600/20" },
  { id: "12", name: "Mening o'g'rigina bolam", author: "G'afur G'ulom", link: "https://ziyouz.uz/hikoyalar/mening-ogriginabola/", category: "Zamonaviy", coverColor: "from-orange-600/20 to-red-600/20" },
  { id: "13", name: "Oq kema", author: "Chingiz Aytmatov", link: "https://ziyouz.uz/qissalar/oq-kema/", category: "Jahon", coverColor: "from-blue-400/20 to-indigo-400/20" },
  { id: "14", name: "Bolalik", author: "Oybek", link: "https://ziyouz.uz/qissalar/bolalik/", category: "Zamonaviy", coverColor: "from-emerald-500/20 to-green-500/20" },
  { id: "15", name: "Chol va dengiz", author: "Ernest Xeminguey", link: "https://ziyouz.uz/qissalar/chol-va-dengiz/", category: "Jahon", coverColor: "from-slate-700/30 to-blue-900/30" },
  { id: "16", name: "Kichkina shahzoda", author: "Antuan de Sent-Ekzyuperi", link: "https://ziyouz.uz/qissalar/kichkina-shahzoda/", category: "Jahon", coverColor: "from-yellow-400/20 to-amber-500/20" },
  { id: "17", name: "Robinzon Kruzo", author: "Daniel Defo", link: "https://ziyouz.uz/romanlar/robinzon-kruzo/", category: "Jahon", coverColor: "from-amber-800/20 to-yellow-900/20" },
  { id: "18", name: "Boburnoma", author: "Zahiriddin Muhammad Bobur", link: "https://ziyouz.uz/tariximiz/boburnoma/", category: "Mumtoz", coverColor: "from-blue-700/20 to-indigo-800/20" },
  { id: "19", name: "Yulduzli tunlar", author: "Pirimqul Qodirov", link: "https://ziyouz.uz/romanlar/yulduzli-tunlar/", category: "Zamonaviy", coverColor: "from-slate-700/20 to-indigo-900/20" },
  { id: "20", name: "Navoiy", author: "Oybek", link: "https://ziyouz.uz/romanlar/navoiy/", category: "Mumtoz", coverColor: "from-emerald-700/20 to-teal-800/30" },
  { id: "21", name: "Qutlug‘ qon", author: "Oybek", link: "https://ziyouz.uz/romanlar/qutlug-qon/", category: "Mumtoz", coverColor: "from-rose-700/20 to-pink-800/20" },
  { id: "22", name: "Sinchalak", author: "Abdulla Qahhor", link: "https://ziyouz.uz/qissalar/sinchalak/", category: "Zamonaviy", coverColor: "from-sky-500/20 to-blue-600/20" },
  { id: "23", name: "Ruhlar isyoni", author: "Erkin Vohidov", link: "https://ziyouz.uz/dostonlar/ruhlar-isyoni/", category: "Zamonaviy", coverColor: "from-purple-600/20 to-violet-700/20" },
  { id: "24", name: "O'zbek xalq ertaklari", author: "O'zbek xalqi", link: "https://ziyouz.uz/ertaklar/", category: "Ertak", coverColor: "from-orange-400/20 to-amber-500/20" },
  { id: "25", name: "Shaytanat (1-kitob)", author: "Tohir Malik", link: "https://ziyouz.uz/romanlar/shaytanat-1-kitob/", category: "Zamonaviy", coverColor: "from-gray-800/40 to-black/40" }
];
