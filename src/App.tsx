import { useState, useEffect } from 'react';
import { 
  MapPin, 
  Wifi, 
  Users, 
  Waves, 
  Utensils, 
  Music, 
  Car, 
  Mountain, 
  ArrowRight,
  Star,
  CheckCircle,
  Menu,
  X
} from 'lucide-react';

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-md py-4' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className={`font-serif text-2xl font-bold tracking-wider ${scrolled ? 'text-primary' : 'text-white'}`}>
          PONDOK OMAHKU
        </div>
        
        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8">
          {['Home', 'Fasilitas', 'Lokasi', 'Ulasan'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`} 
              className={`text-sm font-medium tracking-wide hover:text-secondary transition-colors ${scrolled ? 'text-gray-800' : 'text-white/90'}`}
            >
              {item}
            </a>
          ))}
          <a 
            href="https://www.tiket.com/en-id/homes/indonesia/pondok-omahku-cidahu-611001698851124482" 
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-2 bg-secondary text-white rounded-full font-semibold hover:bg-opacity-90 transition-all shadow-lg text-sm"
          >
            Book Now
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden text-secondary" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} className={scrolled ? 'text-primary' : 'text-white'} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="absolute top-full left-0 w-full bg-white shadow-xl py-6 px-6 flex flex-col space-y-4 md:hidden">
          {['Home', 'Fasilitas', 'Lokasi', 'Ulasan'].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setIsOpen(false)} className="text-gray-800 font-medium">
              {item}
            </a>
          ))}
          <a 
             href="https://www.tiket.com/en-id/homes/indonesia/pondok-omahku-cidahu-611001698851124482"
             className="text-center bg-primary text-white py-3 rounded-lg font-bold"
          >
            Pesan Sekarang
          </a>
        </div>
      )}
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Dark Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://lh3.googleusercontent.com/p/AF1QipOXqWjWbW1Sob7h9kpIMRp-U6DQkRt2_UobIBbr=s1360-w1360-h1020-rw" 
          alt="Villa Pool View" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40 bg-gradient-to-b from-black/60 via-transparent to-primary/90"></div>
      </div>

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto mt-16">
        <span className="text-secondary tracking-[0.2em] text-sm md:text-base font-bold uppercase mb-4 block animate-fade-in-up">
          Hidden Gem di Kaki Gunung Salak
        </span>
        <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl text-white font-bold mb-6 leading-tight shadow-sm">
          Kembali ke Alam,<br/>Kembali ke Ketenangan
        </h1>
        <p className="text-gray-200 text-lg md:text-xl mb-10 font-light max-w-2xl mx-auto">
          Nikmati kesejukan udara Sukabumi di vila privat dengan fasilitas lengkap. Sempurna untuk keluarga dan rombongan hingga 15 orang.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a 
            href="https://www.tiket.com/en-id/homes/indonesia/pondok-omahku-cidahu-611001698851124482" 
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 bg-secondary hover:bg-[#c29263] text-white rounded-full font-bold transition-all transform hover:-translate-y-1 shadow-lg flex items-center justify-center gap-2"
          >
            Cek Ketersediaan <ArrowRight size={20} />
          </a>
          <a 
            href="#fasilitas" 
            className="px-8 py-4 border border-white/30 hover:bg-white/10 text-white rounded-full font-medium transition-all backdrop-blur-sm"
          >
            Lihat Fasilitas
          </a>
        </div>
      </div>
    </section>
  );
};

const Features = () => {
  const features = [
    { icon: <Waves size={32} />, title: "Private Pool", desc: "Kolam renang terpisah untuk dewasa dan anak-anak." },
    { icon: <Users size={32} />, title: "Kapasitas Besar", desc: "3 Kamar Tidur & 3 Kamar Mandi, muat 12-15 orang." },
    { icon: <Utensils size={32} />, title: "Dapur & BBQ", desc: "Peralatan masak lengkap dan area BBQ outdoor." },
    { icon: <Music size={32} />, title: "Hiburan Lengkap", desc: "Tersedia Karaoke dan area memancing." },
    { icon: <Car size={32} />, title: "Parkir Luas", desc: "Area parkir pribadi gratis di lokasi." },
    { icon: <Wifi size={32} />, title: "Konektivitas", desc: "Akses Wi-Fi gratis untuk tetap terhubung." },
  ];

  return (
    <section id="fasilitas" className="py-20 bg-surface">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl md:text-4xl text-primary font-bold mb-4">Fasilitas Premium</h2>
          <div className="w-24 h-1 bg-secondary mx-auto mb-4"></div>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Kami menyediakan segala yang Anda butuhkan untuk liburan yang nyaman tanpa perlu repot.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-shadow border-b-4 border-transparent hover:border-secondary group">
              <div className="text-primary mb-4 group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>
              <h3 className="font-serif text-xl font-bold text-gray-800 mb-2">{feature.title}</h3>
              <p className="text-gray-500 leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
        
        {/* Additional Activities Badge */}
        <div className="mt-12 bg-primary text-white p-8 rounded-2xl flex flex-col md:flex-row items-center justify-between shadow-2xl">
          <div>
            <h3 className="text-2xl font-serif font-bold mb-2">Aktivitas Outdoor?</h3>
            <p className="text-primary-100">Tersedia lapangan futsal/basket dan dekat dengan jalur trekking.</p>
          </div>
          <div className="mt-6 md:mt-0 flex gap-4 text-sm font-semibold">
            <span className="bg-white/20 px-4 py-2 rounded-lg backdrop-blur-md">⚽ Futsal</span>
            <span className="bg-white/20 px-4 py-2 rounded-lg backdrop-blur-md">🏀 Basket</span>
            <span className="bg-white/20 px-4 py-2 rounded-lg backdrop-blur-md">⛰️ Trekking</span>
          </div>
        </div>
      </div>
    </section>
  );
};

const Location = () => {
  return (
    <section id="lokasi" className="py-20 bg-white">
      <div className="container mx-auto px-6 flex flex-col lg:flex-row items-center gap-12">
        <div className="lg:w-1/2">
          <div className="relative rounded-2xl overflow-hidden shadow-2xl border-8 border-white">
             {/* Using a placeholder map image or nature image for aesthetics */}
            <img 
              src="https://imgsrv2.voi.id/ouC3N0Qug2QKl_2MhGzDaFbagCbRkXWYuhpwouOTeKw/auto/1200/675/sm/1/bG9jYWw6Ly8vcHVibGlzaGVycy8zNDQwNy8yMDIxMDIyMDE1NDUtbWFpbi5qcGc.jpg" 
              alt="Pemandangan Gunung Salak" 
              className="w-full h-[400px] object-cover hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur px-4 py-2 rounded-lg shadow-lg">
              <p className="flex items-center gap-2 text-primary font-bold"><MapPin size={18}/> Cidahu, Sukabumi</p>
            </div>
          </div>
        </div>
        
        <div className="lg:w-1/2">
          <h2 className="font-serif text-3xl md:text-4xl text-primary font-bold mb-6">Lokasi Strategis & Asri</h2>
          <p className="text-gray-600 mb-8 leading-relaxed">
            Terletak di kawasan Cidahu yang sejuk, Pondok Omahku menawarkan akses mudah ke berbagai destinasi wisata alam. 
            Meskipun akses jalan desa memberikan nuansa petualangan tersendiri, keindahan yang menanti sangat sepadan.
          </p>

          <ul className="space-y-4">
            {[
              "Dekat Javanaland Water Park (240m)",
              "Akses Trekking ke Kawah Ratu",
              "Dekat Curug Sawer & Curug Dua Undak",
              "Area Wisata Batu Tapak"
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-3 text-gray-700">
                <CheckCircle size={20} className="text-secondary" />
                {item}
              </li>
            ))}
          </ul>
          
          <div className="mt-10">
            <a 
              href="https://share.google/GaSN7fz2uG9VpuLvI" 
              target="_blank"
              rel="noopener noreferrer" 
              className="inline-flex items-center text-primary font-bold hover:text-secondary transition-colors underline decoration-2 underline-offset-4"
            >
              Lihat di Google Maps <ArrowRight size={18} className="ml-2"/>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  return (
    <section id="ulasan" className="py-20 bg-primary relative overflow-hidden">
      {/* Decorative BG pattern */}
      <Mountain className="absolute -right-20 -bottom-20 text-white/5 w-96 h-96" />
      
      <div className="container mx-auto px-6 relative z-10">
        <h2 className="font-serif text-3xl md:text-4xl text-white font-bold mb-12 text-center">Apa Kata Mereka?</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl border border-white/10 text-white">
            <div className="flex gap-1 text-secondary mb-4">
              {[1,2,3,4,5].map(s => <Star key={s} size={16} fill="currentColor" />)}
            </div>
            <p className="italic text-gray-200 mb-6">"Villa yang keren dengan harga terjangkau. Cocok untuk barbeque dan berkumpul bersama keluarga besar."</p>
            <p className="font-bold font-serif">– Pengunjung Tiket.com</p>
          </div>

          <div className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl border border-white/10 text-white md:scale-105 shadow-2xl">
            <div className="flex gap-1 text-secondary mb-4">
              {[1,2,3,4,5].map(s => <Star key={s} size={16} fill="currentColor" />)}
            </div>
            <p className="italic text-gray-200 mb-6">"Tempat ternyaman yang pernah saya kunjungi. Penjaganya sangat ramah dan kolam renangnya bersih."</p>
            <p className="font-bold font-serif">– Tamu Google Review</p>
          </div>

          <div className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl border border-white/10 text-white">
            <div className="flex gap-1 text-secondary mb-4">
              {[1,2,3,4,5].map(s => <Star key={s} size={16} fill="currentColor" />)}
            </div>
            <p className="italic text-gray-200 mb-6">"Owner-nya ramah, pegawainya sopan. Suasananya bikin betah lama-lama disini."</p>
            <p className="font-bold font-serif">– Tamu Setia</p>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-12 border-t border-gray-800">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <h3 className="font-serif text-2xl font-bold mb-2">Pondok Omahku</h3>
            <p className="text-gray-400 text-sm">Cidahu, Sukabumi, Jawa Barat 43358</p>
            <p className="text-gray-400 text-sm mt-1">Tel: +62 818-817-261</p>
          </div>
          
          <div className="flex flex-col items-center md:items-end gap-4">
             <p className="text-gray-500 text-sm">Siap untuk liburan?</p>
             <a 
              href="https://www.tiket.com/en-id/homes/indonesia/pondok-omahku-cidahu-611001698851124482" 
              target="_blank"
              rel="noopener noreferrer"
              className="bg-secondary px-6 py-2 rounded-lg text-white font-semibold hover:bg-white hover:text-primary transition-colors"
            >
              Book via Tiket.com
            </a>
          </div>
        </div>
        <div className="mt-12 text-center text-gray-600 text-xs">
          &copy; {new Date().getFullYear()} Pondok Omahku Cidahu. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

function App() {
  return (
    <div className="font-sans antialiased bg-surface">
      <Navbar />
      <Hero />
      <Features />
      <Location />
      <Testimonials />
      <Footer />
      
      {/* Sticky Mobile CTA */}
      <div className="md:hidden fixed bottom-0 w-full bg-white p-4 border-t border-gray-200 z-50 flex items-center justify-between shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)]">
        <div>
          <p className="text-xs text-gray-500">Mulai dari</p>
          <p className="text-primary font-bold text-lg">Rp 1.000.000<span className="text-xs font-normal text-gray-400">/malam</span></p>
        </div>
        <a 
          href="https://www.tiket.com/en-id/homes/indonesia/pondok-omahku-cidahu-611001698851124482"
          className="bg-secondary text-white px-6 py-3 rounded-lg font-bold shadow-lg"
        >
          Pesan
        </a>
      </div>
    </div>
  );
}

export default App;