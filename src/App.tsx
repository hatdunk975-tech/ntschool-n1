import { useState, useMemo, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Library, 
  Search, 
  BookOpen, 
  X, 
  LogOut, 
  Bookmark, 
  ChevronRight, 
  Sparkles,
  Lock,
  ArrowRight,
  BookMarked
} from 'lucide-react';
import { BOOKS, Book } from './constants';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('Barchasi');

  const categories = ['Barchasi', 'Mumtoz', 'Zamonaviy', 'Ertak', 'Jahon'];

  const filteredBooks = useMemo(() => {
    return BOOKS.filter(book => {
      const matchesSearch = book.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          book.author?.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = activeCategory === 'Barchasi' || book.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, activeCategory]);

  if (!isAuthenticated) {
    return <Login onLogin={() => setIsAuthenticated(true)} />;
  }

  return (
    <div className="min-h-screen bg-bg-deep flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-40 glass border-b border-white/5 px-6 py-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-brand-primary rounded-xl flex items-center justify-center shadow-lg shadow-brand-primary/20">
              <Library className="text-white w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-white leading-none">NT School</h1>
              <p className="text-xs text-slate-400 font-medium mt-1 uppercase tracking-wider">Raqamli Kutubxona</p>
            </div>
          </div>

          <div className="flex items-center gap-4 flex-1 max-w-xl">
            <div className="relative flex-1 group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 group-focus-within:text-brand-primary transition-colors" />
              <input 
                type="text" 
                placeholder="Kitob yoki muallif qidirish..."
                className="w-full bg-white/5 border border-white/10 rounded-full pl-10 pr-4 py-2 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-primary/50 focus:border-brand-primary transition-all"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <button 
              onClick={() => setIsAuthenticated(false)}
              className="p-2 rounded-full hover:bg-white/5 text-slate-400 hover:text-white transition-colors"
              title="Chiqish"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl mx-auto w-full px-6 py-8">
        {/* Categories */}
        <div className="flex items-center gap-2 overflow-x-auto pb-6 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all whitespace-nowrap ${
                activeCategory === cat 
                  ? 'bg-brand-primary text-white shadow-lg shadow-brand-primary/20' 
                  : 'bg-white/5 text-slate-400 hover:bg-white/10 hover:text-slate-200 border border-white/5'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Home Section */}
        <section className="mb-12 relative rounded-3xl overflow-hidden bg-gradient-to-br from-slate-900 to-indigo-950 p-8 md:p-12 border border-white/10">
          <div className="relative z-10 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-primary/10 border border-brand-primary/20 text-brand-primary text-xs font-bold uppercase tracking-widest mb-6">
              <Sparkles className="w-3 h-3" />
              <span>Yangi nashrlar</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-display font-black text-white italic mb-6 leading-[1.1]">
              Bilimlar Dunyosiga <br /> Xush Kelibsiz
            </h2>
            <p className="text-lg text-slate-300 mb-8 leading-relaxed">
              Kutubxonamizda o'zbek adabiyoti durdonalari va jahon klassikalarini istalgan vaqtda, istalgan joyda mutolaa qiling.
            </p>
            <div className="flex items-center gap-4">
              <button 
                onClick={() => {
                  const el = document.getElementById('books-grid');
                  el?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="bg-brand-primary hover:bg-brand-secondary text-white px-8 py-3 rounded-xl font-bold transition-all flex items-center gap-2 group shadow-xl shadow-brand-primary/30"
              >
                Mutolaani boshlash
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
          <div className="absolute top-0 right-0 w-1/2 h-full opacity-30 md:opacity-100 pointer-events-none">
             <div className="absolute inset-0 bg-gradient-to-l from-indigo-950 to-transparent z-10" />
             <div className="h-full flex items-center justify-end pr-12 pb-12 rotate-12 scale-110">
               <BookOpen className="w-64 h-64 text-brand-primary/20" />
             </div>
          </div>
        </section>

        {/* Books Grid */}
        <div id="books-grid">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-bold text-white flex items-center gap-2">
              <BookMarked className="w-6 h-6 text-brand-primary" />
              Kitoblar To'plami
              <span className="ml-2 text-sm font-normal text-slate-500">({filteredBooks.length})</span>
            </h3>
          </div>

          <motion.div 
            layout
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6"
          >
            <AnimatePresence mode='popLayout'>
              {filteredBooks.map((book, idx) => (
                <motion.div
                  key={book.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ delay: idx * 0.05, duration: 0.4 }}
                >
                  <BookCard book={book} onClick={() => setSelectedBook(book)} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {filteredBooks.length === 0 && (
            <div className="py-20 text-center">
              <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6 border border-white/5">
                <Search className="w-10 h-10 text-slate-600" />
              </div>
              <h4 className="text-xl font-bold text-white mb-2">Hech narsa topilmadi</h4>
              <p className="text-slate-500">Qidiruv so'rovini o'zgartirib ko'ring</p>
            </div>
          )}
        </div>
      </main>

      {/* Reader Modal */}
      <AnimatePresence>
        {selectedBook && (
          <BookReader 
            book={selectedBook} 
            onClose={() => setSelectedBook(null)} 
          />
        )}
      </AnimatePresence>

      <footer className="border-t border-white/5 py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-brand-primary rounded-lg flex items-center justify-center">
              <Library className="text-white w-5 h-5" />
            </div>
            <span className="font-bold text-white">NT School Kutubxona</span>
          </div>
          <p className="text-slate-500 text-sm">
            © 2024 NT School. Barcha huquqlar himoyalangan.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-slate-500 hover:text-white transition-colors">Telegram</a>
            <a href="#" className="text-slate-500 hover:text-white transition-colors">Instagram</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

function Login({ onLogin }: { onLogin: () => void }) {
  const [pass, setPass] = useState('');
  const [error, setError] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (pass === 'ntschool') {
      onLogin();
    } else {
      setError(true);
      setTimeout(() => setError(false), 2000);
    }
  };

  return (
    <div className="min-h-screen bg-bg-deep flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-primary/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-indigo-600/10 rounded-full blur-[100px] translate-y-1/3 -translate-x-1/4" />

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md relative z-10"
      >
        <div className="glass p-8 md:p-10 rounded-[32px] shadow-2xl">
          <div className="flex flex-col items-center mb-8 text-center">
            <div className="w-16 h-16 bg-brand-primary rounded-2xl flex items-center justify-center shadow-xl shadow-brand-primary/30 mb-6">
              <Library className="text-white w-8 h-8" />
            </div>
            <h2 className="text-3xl font-bold text-white mb-2">Xush Kelibsiz</h2>
            <p className="text-slate-400">Kutubxonaga kirish uchun parolni kiriting</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-300 ml-1">Parol</label>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500 group-focus-within:text-brand-primary transition-colors" />
                <input 
                  autoFocus
                  type="password" 
                  placeholder="••••••••"
                  className={`w-full bg-white/5 border ${error ? 'border-red-500 ring-2 ring-red-500/20' : 'border-white/10'} rounded-2xl pl-12 pr-4 py-4 text-white placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-brand-primary/50 transition-all`}
                  value={pass}
                  onChange={(e) => setPass(e.target.value)}
                />
              </div>
              {error && (
                <motion.p 
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-red-500 text-sm font-medium ml-1"
                >
                  Noto'g'ri parol, qaytadan urinib ko'ring.
                </motion.p>
              )}
            </div>

            <button 
              type="submit"
              className="w-full bg-brand-primary hover:bg-brand-secondary text-white py-4 rounded-2xl font-bold text-lg transition-all shadow-lg shadow-brand-primary/25 active:scale-[0.98]"
            >
              Kirish
            </button>
          </form>

          <div className="mt-8 pt-8 border-t border-white/5 text-center">
            <p className="text-slate-500 text-sm italic">Parol: <span className="text-slate-400 font-mono">ntschool</span></p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function BookCard({ book, onClick }: { book: Book, onClick: () => void }) {
  return (
    <div 
      onClick={onClick}
      className="glass-card group flex flex-col h-full rounded-2xl overflow-hidden cursor-pointer"
    >
      <div className={`aspect-[3/4] relative bg-gradient-to-br ${book.coverColor || 'from-slate-800 to-slate-900'} p-6 flex flex-col justify-end overflow-hidden`}>
        {/* Book Spine Texture Effect */}
        <div className="absolute left-0 top-0 bottom-0 w-2 bg-gradient-to-r from-black/20 to-transparent" />
        
        {/* Icon Overlay */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-10 group-hover:opacity-20 transform transition-all duration-500 group-hover:scale-110">
          <BookOpen className="w-24 h-24" />
        </div>

        <div className="relative z-10">
           <div className="mb-2 inline-block px-2 py-0.5 bg-black/30 backdrop-blur-md rounded text-[10px] font-bold uppercase tracking-wider text-white">
            {book.category}
          </div>
          <h4 className="text-lg font-bold text-white line-clamp-2 leading-tight group-hover:text-brand-secondary transition-colors">
            {book.name}
          </h4>
          <p className="text-xs text-slate-300 mt-2 line-clamp-1 flex items-center gap-1 opacity-80">
            <span className="w-4 h-[1px] bg-slate-500" />
            {book.author}
          </p>
        </div>

        {/* Hover Action */}
        <div className="absolute bottom-4 right-4 translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
          <div className="w-8 h-8 rounded-full bg-white text-brand-primary flex items-center justify-center shadow-lg">
            <ChevronRight className="w-5 h-5" />
          </div>
        </div>
      </div>
      <div className="p-4 bg-white/[0.02] flex items-center justify-between border-t border-white/5">
        <div className="flex items-center gap-1.5 text-[10px] text-slate-500 uppercase tracking-widest font-bold">
          <BookOpen className="w-3 h-3" />
          O‘qish
        </div>
        <Bookmark className="w-3.5 h-3.5 text-slate-600 hover:text-brand-primary transition-colors" />
      </div>
    </div>
  );
}

function BookReader({ book, onClose }: { book: Book, onClose: () => void }) {
  const [isIframeLoaded, setIsIframeLoaded] = useState(false);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex flex-col bg-bg-deep"
    >
      <header className="h-16 flex items-center justify-between px-6 border-b border-white/5 glass relative z-10">
        <div className="flex items-center gap-4">
          <button 
            onClick={onClose}
            className="p-2 -ml-2 rounded-full hover:bg-white/5 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
          <div className="flex items-center gap-3">
            <div className={`w-8 h-8 rounded bg-gradient-to-br ${book.coverColor} flex items-center justify-center`}>
              <BookOpen className="w-4 h-4 text-white" />
            </div>
            <div>
              <h3 className="font-bold text-white text-sm md:text-base leading-none mb-1">{book.name}</h3>
              <p className="text-[10px] md:text-xs text-slate-500 uppercase tracking-wider font-medium">{book.author}</p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <a 
            href={book.link} 
            target="_blank" 
            rel="noopener noreferrer"
            className="hidden md:flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 rounded-full text-xs font-bold text-white transition-all border border-white/10"
          >
            Saytda ochish
            <Sparkles className="w-3 h-3 text-brand-primary" />
          </a>
          <button 
            onClick={onClose}
            className="px-4 py-2 bg-red-500/10 hover:bg-red-500/20 text-red-500 rounded-full text-xs font-bold transition-all border border-red-500/20"
          >
            Yopish
          </button>
        </div>
      </header>

      <div className="flex-1 relative bg-white">
        {!isIframeLoaded && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-bg-deep z-0">
             <motion.div 
               animate={{ 
                 scale: [1, 1.1, 1],
                 opacity: [0.3, 0.6, 0.3] 
               }}
               transition={{ duration: 2, repeat: Infinity }}
               className="w-20 h-20 bg-brand-primary/20 rounded-full flex items-center justify-center mb-4"
             >
               <Library className="text-brand-primary w-10 h-10" />
             </motion.div>
             <p className="text-slate-500 font-medium animate-pulse">Kitob yuklanmoqda...</p>
             <p className="text-[10px] text-slate-600 mt-4 max-w-xs text-center px-6">
                Agar sahifa yuklanmasa, "Saytda ochish" tugmasini bosing (Ayrim saytlar xavfsizlik tufayli iframe'ni bloklashi mumkin).
             </p>
          </div>
        )}
        <iframe 
          src={book.link}
          className="w-full h-full border-none relative z-10"
          onLoad={() => setIsIframeLoaded(true)}
          title={book.name}
        />
      </div>
    </motion.div>
  );
}
