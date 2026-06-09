import React, { useState, useEffect } from "react";
import "./App.css";

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <div className="nav-brand"> WildhanGarage</div>
      <ul className="nav-links">
        <li><a href="#koleksi">Koleksi</a></li>
        <li><a href="#keunggulan">Keunggulan</a></li>
        <li><a href="#produk">Produk</a></li>
        <li><a href="#testimoni">Testimoni</a></li>
      </ul>
      <a href="#produk" className="btn-nav">Belanja Sekarang</a>
    </nav>
  );
}

function Hero() {
  return (
    <section className="hero">
      <div className="hero-badge">🏆 #1 Toko Diecast Terpercaya di Indonesia</div>
      <h1 className="hero-title">
        Koleksi Diecast <br />
        <span className="accent">Premium & Langka</span>
      </h1>
      <p className="hero-subtitle">
        Temukan ribuan model diecast dari brand ternama dunia — Hot Wheels, Tomica,
        Matchbox, dan masih banyak lagi. Kualitas original, harga terbaik, pengiriman aman.
      </p>
      <div className="hero-cta">
        <a href="#produk" className="btn-primary">Lihat Koleksi</a>
        <a href="#keunggulan" className="btn-ghost">Kenapa WildhanGarage? →</a>
      </div>
      <div className="hero-stats">
        <div className="stat"><span className="stat-num">10K+</span><span className="stat-label">Produk</span></div>
        <div className="stat-divider" />
        <div className="stat"><span className="stat-num">50K+</span><span className="stat-label">Pelanggan</span></div>
        <div className="stat-divider" />
        <div className="stat"><span className="stat-num">4.9★</span><span className="stat-label">Rating</span></div>
        <div className="stat-divider" />
        <div className="stat"><span className="stat-num">100%</span><span className="stat-label">Original</span></div>
      </div>
    </section>
  );
}

const keunggulan = [
  { icon: "✅", title: "100% Original", desc: "Semua produk kami dijamin original langsung dari distributor resmi. Bukan KW, bukan replika." },
  { icon: "🚚", title: "Pengiriman Aman", desc: "Dikemas dengan bubble wrap tebal dan box khusus agar diecast sampai dalam kondisi sempurna." },
  { icon: "💰", title: "Harga Terbaik", desc: "Harga kompetitif dengan kualitas terjamin. Tersedia program member untuk diskon eksklusif." },
  { icon: "🔍", title: "Mudah Dicari", desc: "Filter berdasarkan brand, skala, tahun, warna, hingga seri. Temukan koleksi impianmu dengan cepat." },
  { icon: "💬", title: "Konsultasi Gratis", desc: "Tim kami siap membantu kamu memilih diecast sesuai budget dan preferensi koleksi." },
  { icon: "🔄", title: "Garansi Retur", desc: "Produk cacat atau tidak sesuai? Kami jamin retur/tukar dalam 7 hari tanpa pertanyaan." },
];

function Keunggulan() {
  return (
    <section className="section" id="keunggulan">
      <div className="section-header">
        <p className="section-tag">Kenapa Pilih Kami</p>
        <h2>Belanja Diecast Lebih Menyenangkan</h2>
        <p className="section-sub">Kami hadir untuk memenuhi kebutuhan para kolektor sejati.</p>
      </div>
      <div className="features-grid">
        {keunggulan.map((f, i) => (
          <div className="feature-card" key={i}>
            <div className="feature-icon">{f.icon}</div>
            <h3>{f.title}</h3>
            <p>{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

const produk = [
  { nama: "Hot Wheels RLC Camaro COPO", brand: "Hot Wheels", skala: "1:64", harga: "Rp 450.000", badge: "🔥 Terlaris", img: "🚙" },
  { nama: "Tomica Premium Nissan GT-R", brand: "Tomica", skala: "1:64", harga: "Rp 280.000", badge: "⭐ Baru", img: "🏎️" },
  { nama: "Matchbox '70 Dodge Challenger", brand: "Matchbox", skala: "1:64", harga: "Rp 95.000", badge: "", img: "🚗" },
  { nama: "Hot Wheels '67 Ford Mustang", brand: "Hot Wheels", skala: "1:64", harga: "Rp 120.000", badge: "🔥 Terlaris", img: "🚘" },
  { nama: "Tomica Toyota Land Cruiser 300", brand: "Tomica", skala: "1:64", harga: "Rp 195.000", badge: "⭐ Baru", img: "🚙" },
  { nama: "Auto World 1969 Dodge Charger", brand: "Auto World", skala: "1:64", harga: "Rp 350.000", badge: "💎 Langka", img: "🏎️" },
  { nama: "Hot Wheels Treasure Hunt Porsche", brand: "Hot Wheels", skala: "1:64", harga: "Rp 750.000", badge: "💎 Langka", img: "🚗" },
  { nama: "Majorette Lamborghini Urus", brand: "Majorette", skala: "1:64", harga: "Rp 85.000", badge: "", img: "🚘" },
];

function Produk() {
  const [filter, setFilter] = useState("Semua");
  const brands = ["Semua", "Hot Wheels", "Tomica", "Matchbox", "Auto World", "Majorette"];
  const filtered = filter === "Semua" ? produk : produk.filter(p => p.brand === filter);

  return (
    <section className="section" id="produk">
      <div className="section-header">
        <p className="section-tag">Koleksi Kami</p>
        <h2>Produk Pilihan</h2>
        <p className="section-sub">Dari edisi reguler hingga treasure hunt dan limited edition.</p>
      </div>
      <div className="filter-row">
        {brands.map(b => (
          <button key={b} className={`filter-btn ${filter === b ? "active" : ""}`} onClick={() => setFilter(b)}>{b}</button>
        ))}
      </div>
      <div className="produk-grid">
        {filtered.map((p, i) => (
          <div className="produk-card" key={i}>
            {p.badge && <div className="produk-badge">{p.badge}</div>}
            <div className="produk-img">{p.img}</div>
            <div className="produk-info">
              <p className="produk-brand">{p.brand} · {p.skala}</p>
              <h3 className="produk-nama">{p.nama}</h3>
              <div className="produk-footer">
                <span className="produk-harga">{p.harga}</span>
                <button className="btn-cart">+ Keranjang</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

const testimoni = [
  { nama: "Rizky Pratama", kota: "Jakarta", teks: "Udah langganan 2 tahun di DiecastKing. Packagingnya rapi banget, belum pernah ada yang rusak. Hot Wheels RLC yang susah dicari pun ada di sini!", avatar: "RP" },
  { nama: "Dinda Ayu", kota: "Surabaya", teks: "Pertama kali beli diecast online di sini dan langsung kapok beli di tempat lain. Responsif, original, dan harganya bersaing. Recommended banget!", avatar: "DA" },
  { nama: "Fajar Nugroho", kota: "Bandung", teks: "Koleksi Tomica Premium saya makin lengkap berkat DiecastKing. Stoknya lengkap, pre-order juga selalu on time. Top banget!", avatar: "FN" },
  { nama: "Mega Sari", kota: "Yogyakarta", teks: "Beli Treasure Hunt pertama kali di sini. Dijamin original dengan sertifikat. Pelayanan CS-nya juga ramah dan cepat balas chat!", avatar: "MS" },
];

function Testimoni() {
  return (
    <section className="section" id="testimoni">
      <div className="section-header">
        <p className="section-tag">Testimoni</p>
        <h2>Kata Para Kolektor</h2>
        <p className="section-sub">Bergabung dengan 50.000+ kolektor puas di seluruh Indonesia.</p>
      </div>
      <div className="testimonials-grid">
        {testimoni.map((t, i) => (
          <div className="testimonial-card" key={i}>
            <div className="stars">★★★★★</div>
            <p className="testimonial-text">"{t.teks}"</p>
            <div className="testimonial-author">
              <div className="avatar">{t.avatar}</div>
              <div>
                <p className="author-name">{t.nama}</p>
                <p className="author-role">Kolektor · {t.kota}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="cta-section">
      <h2>Mulai Koleksimu Sekarang! 🏎️</h2>
      <p>Daftar sebagai member dan dapatkan diskon 15% untuk pembelian pertamamu.</p>
      <div className="hero-cta">
        <a href="#produk" className="btn-primary">Belanja Sekarang</a>
        <a href="#keunggulan" className="btn-ghost">Pelajari Lebih Lanjut →</a>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-brand">🚗 DiecastKing</div>
      <p className="footer-copy">© 2025 DiecastKing · Toko Diecast Original Terpercaya Indonesia</p>
      <div className="footer-links">
        <a href="#">Instagram</a>
        <a href="#">Tokopedia</a>
        <a href="#">Shopee</a>
        <a href="#">WhatsApp</a>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="app">
      <Navbar />
      <Hero />
      <Keunggulan />
      <Produk />
      <Testimoni />
      <CTA />
      <Footer />
    </div>
  );
}