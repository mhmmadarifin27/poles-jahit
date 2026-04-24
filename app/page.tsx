"use client";

import { useState, useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { MapPin, Phone, ArrowRight, CheckCircle2, Star, Info, Menu, X } from "lucide-react";

// --- KOMPONEN ANIMASI ANGKA ---
function AnimatedCounter({ from, to, suffix = "" }: { from: number, to: number, suffix?: string }) {
  const [count, setCount] = useState(from);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (inView) {
      let startTimestamp: number | null = null;
      const duration = 2000; // Durasi animasi 2 detik
      const step = (timestamp: number) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        setCount(Math.floor(progress * (to - from) + from));
        if (progress < 1) window.requestAnimationFrame(step);
      };
      window.requestAnimationFrame(step);
    }
  }, [inView, from, to]);

  return <span ref={ref}>{count}{suffix}</span>;
}

export default function Home() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  // State untuk form WhatsApp
  const [formData, setFormData] = useState({ nama: "", layanan: "Klinik Sepatu", detail: "" });

  // Data Layanan Baru (Tambah Wall Panel & Harga)
  const services = [
    { title: "Klinik Sepatu", price: "Rp 50.000", items: ["Deep Cleaning & Unyellowing", "Lem & Jahit Sol (Reglue)", "Repaint & Ganti Warna Kulit"] },
    { title: "Restorasi Tas", price: "Rp 150.000", items: ["Cuci Tas Kanvas & Kulit", "Ganti Resleting & Hardware", "Perbaikan Tali Putus/Koyak"] },
    { title: "Sofa Custom", price: "Rp 850.000", items: ["Ganti Kain/Kulit Sofa", "Tambah Busa Amblas", "Pembuatan Sofa Custom Baru"] },
    { title: "Wall Panel Busa", price: "Rp 350.000/m²", items: ["Pemasangan Wall Panel Aesthetic", "Bahan Busa Premium & Kedap Suara", "Custom Ukuran & Warna"] }
  ];

  // Data Portfolio Diperbanyak untuk Auto-Scroll
  const portfolios = [
    { id: 1, img: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=400", title: "Sepatu Kulit" },
    { id: 2, img: "https://images.unsplash.com/photo-1584916201218-f4242ceb4809?w=400", title: "Tas Branded" },
    { id: 3, img: "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=400", title: "Sofa Minimalis" },
    { id: 4, img: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=400", title: "Wall Panel Kamar" },
    { id: 5, img: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400", title: "Sneakers Reglue" },
    { id: 6, img: "https://images.unsplash.com/photo-1550596334-7bb40a71b6bc?w=400", title: "Sofa Chesterfield" },
  ];

  // Data Testimoni
  const reviewsRow1 = [
    { text: "Bener-bener life saver! Sepatu kesayangan jebol pas mau dipake acara, dibawa ke sini langsung mulus lagi.", author: "Bima A." },
    { text: "Hasil re-cover sofanya rapi banget, jahitannya presisi kayak beli baru. Worth every penny!", author: "Keluarga Siregar" },
    { text: "Highly recommended. Tas kulit vintage saya jamuran parah, sekarang udah balik kinclong dan wangi.", author: "Sarah W." },
    { text: "Pengerjaan cepat dan adminnya ramah banget diajak konsultasi bahan.", author: "Reza F." },
  ];

  const reviewsRow2 = [
    { text: "Udah langganan cuci sepatu di sini. Selalu puas sama hasilnya, gak pernah ngecewain.", author: "Dicky M." },
    { text: "Ganti resleting tas branded saya rapi banget, bener-bener pake sparepart yang kualitasnya setara ori.", author: "Anita K." },
    { text: "Sofa lama peninggalan orang tua berhasil diselamatkan. Terima kasih PolesJahit!", author: "Bpk. Hendra" },
    { text: "Harganya masuk akal banget untuk kualitas pengerjaan level artisan begini.", author: "Tiara P." },
  ];

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // 1. Logika Pemilihan Nomor Admin Otomatis
    let targetNomorWA = "";
    
    if (formData.layanan === "Klinik Sepatu" || formData.layanan === "Restorasi Tas") {
      targetNomorWA = "6289506505796"; // Ganti dengan Nomor Asli Admin 1 (Sepatu & Tas)
    } else {
      targetNomorWA = "6285810390120"; // Ganti dengan Nomor Asli Admin 2 (Sofa & Wall Panel)
    }

    // 2. Format Pesan
    const text = `Halo Admin PolesJahit, saya *${formData.nama}*.\nSaya butuh layanan: *${formData.layanan}*.\n\nDetail Keluhan/Alamat: ${formData.detail}`;

    // 3. Eksekusi Buka WhatsApp
    window.open(`https://wa.me/${targetNomorWA}?text=${encodeURIComponent(text)}`);
  };

  const renderStars = () => (
    <div className="flex gap-1 mb-4">
      {[...Array(5)].map((_, i) => <Star key={i} size={16} className="fill-[#F59E0B] text-[#F59E0B]" />)}
    </div>
  );

  return (
    <div className="bg-[#FAFAFA] text-[#3E2723] font-sans min-h-screen overflow-hidden">
      
      {/* NAVIGATION DENGAN HAMBURGER MENU */}
      <nav className="fixed w-full bg-[#FAFAFA]/95 backdrop-blur-md z-50 py-4 px-6 md:px-12 flex justify-between items-center border-b border-gray-200">
        <div className="text-xl md:text-2xl font-bold tracking-tight text-[#3E2723]">PolesJahit</div>
        
        {/* Menu Desktop */}
        <div className="hidden md:flex items-center space-x-8 text-xs font-semibold tracking-widest uppercase text-gray-500">
          <a href="#layanan" className="hover:text-[#3E2723] transition-colors">Layanan</a>
          <a href="#portfolio" className="hover:text-[#3E2723] transition-colors">Portfolio</a>
          <a href="#testimoni" className="hover:text-[#3E2723] transition-colors">Testimoni</a>
          <a href="#kontak" className="hover:text-[#3E2723] transition-colors">Kontak</a>
          <a href="#kontak" className="bg-[#3E2723] text-white px-6 py-2.5 rounded-full hover:bg-[#2A1A17] transition-all shadow-md">
            Booking Sekarang
          </a>
        </div>

        {/* Tombol Hamburger Mobile */}
        <button className="md:hidden text-[#3E2723]" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </nav>

      {/* Menu Dropdown Mobile */}
      {isMobileMenuOpen && (
        <div className="fixed top-[68px] left-0 w-full bg-white border-b border-gray-200 shadow-lg z-40 flex flex-col p-6 space-y-6 md:hidden">
          <a href="#layanan" onClick={() => setIsMobileMenuOpen(false)} className="text-sm font-semibold tracking-widest uppercase text-gray-700">Layanan</a>
          <a href="#portfolio" onClick={() => setIsMobileMenuOpen(false)} className="text-sm font-semibold tracking-widest uppercase text-gray-700">Portfolio</a>
          <a href="#testimoni" onClick={() => setIsMobileMenuOpen(false)} className="text-sm font-semibold tracking-widest uppercase text-gray-700">Testimoni</a>
          <a href="#kontak" onClick={() => setIsMobileMenuOpen(false)} className="text-sm font-semibold tracking-widest uppercase text-gray-700">Kontak</a>
        </div>
      )}

      {/* HERO SECTION (Font Kembali Elegan & Foto Diperbaiki) */}
      <section className="min-h-screen flex flex-col md:flex-row">
        {/* Tambahan pt-32 agar teks tidak tertimpa header */}
        <motion.div 
          className="w-full md:w-1/2 flex flex-col justify-center px-6 sm:px-8 md:px-20 pt-32 pb-16 md:pt-32" 
          initial="hidden" animate="visible" variants={fadeUp}
        >
          {/* Label kecil dikembalikan */}
          <p className="text-xs font-semibold tracking-[0.2em] text-gray-400 mb-4 uppercase">
            Artisanal Restoration
          </p>

          {/* Font kembali tipis (font-light) dan elegan seperti semula */}
          <h1 className="text-5xl md:text-7xl font-light leading-tight mb-6 text-[#3E2723]">
            Reviving<br />Heritage,<br />One Stitch at<br />a Time.
          </h1>
          
          <p className="text-gray-500 mb-8 max-w-md leading-relaxed text-base md:text-lg">
            Spesialis restorasi sepatu, tas, sofa, dan instalasi wall panel premium dengan ketelitian tingkat artisan tinggi.
          </p>

          {/* Tombol Kotak Bersanding untuk HP tetap dipertahankan */}
          <div className="flex flex-row gap-3 w-full sm:w-max">
            <a href="#kontak" className="flex-1 sm:flex-none bg-[#5D4037] text-white px-4 py-3.5 sm:px-8 sm:py-4 text-xs sm:text-sm font-semibold tracking-wider hover:bg-[#3E2723] transition-all text-center uppercase">
              Konsultasi
            </a>
            <a href="#layanan" className="flex-1 sm:flex-none border-2 border-[#5D4037] text-[#5D4037] px-4 py-3.5 sm:px-8 sm:py-4 text-xs sm:text-sm font-semibold tracking-wider hover:bg-[#EFEBE9] transition-all text-center uppercase">
              Layanan
            </a>
          </div>
        </motion.div>

        {/* Foto Hero (Link Diperbaiki menggunakan gambar yang pasti aman) */}
        <div className="w-full md:w-1/2 h-[50vh] md:h-screen bg-[#3E2723] relative">
          <img 
            src="https://images.unsplash.com/photo-1605810230434-7631ac76ec81?q=80&w=1000&auto=format&fit=crop" 
            alt="Leather Craft" 
            className="w-full h-full object-cover opacity-80" 
          />
        </div>
      </section>
      {/* SECTION ANGKA STATISTIK (ANIMASI) */}
      <section className="bg-white py-12 border-b border-gray-100 shadow-sm relative z-10">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-gray-100">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <h3 className="text-4xl md:text-5xl font-light text-[#3E2723] mb-2"><AnimatedCounter from={0} to={2500} suffix="+" /></h3>
            <p className="text-xs tracking-widest text-gray-500 uppercase">Barang Direstorasi</p>
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} transition={{ delay: 0.1 }}>
            <h3 className="text-4xl md:text-5xl font-light text-[#3E2723] mb-2"><AnimatedCounter from={0} to={5} suffix="+" /></h3>
            <p className="text-xs tracking-widest text-gray-500 uppercase">Tahun Pengalaman</p>
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} transition={{ delay: 0.2 }}>
            <h3 className="text-4xl md:text-5xl font-light text-[#3E2723] mb-2"><AnimatedCounter from={0} to={100} suffix="%" /></h3>
            <p className="text-xs tracking-widest text-gray-500 uppercase">Garansi Kepuasan</p>
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} transition={{ delay: 0.3 }}>
            <h3 className="text-4xl md:text-5xl font-light text-[#3E2723] mb-2"><AnimatedCounter from={0} to={14} /></h3>
            <p className="text-xs tracking-widest text-gray-500 uppercase">Ahli Artisan</p>
          </motion.div>
        </div>
      </section>

      {/* JASA YANG DITAWARKAN (Desain Baru Melengkung & Efek Warna) */}
      <section id="layanan" className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
        <motion.div className="mb-16 text-center" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
          <p className="text-xs font-semibold tracking-widest text-gray-400 mb-2 uppercase">Layanan Kami</p>
          <h2 className="text-3xl md:text-4xl font-light">Spesialisasi Reparasi & Custom</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div 
              key={index} 
              className="group bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-2xl hover:bg-[#3E2723] hover:-translate-y-2 transition-all duration-500 flex flex-col justify-between"
              initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} transition={{ delay: index * 0.1 }}
            >
              <div>
                <h3 className="text-xl font-semibold mb-2 group-hover:text-white transition-colors duration-500">{service.title}</h3>
                <p className="text-[#A1887F] font-medium mb-6 pb-4 border-b border-gray-100 group-hover:border-[#5D4037] transition-colors duration-500">
                  Mulai dari <span className="font-bold">{service.price}</span>
                </p>
                <ul className="space-y-4 mb-8">
                  {service.items.map((item, i) => (
                    <li key={i} className="flex items-start">
                      <CheckCircle2 size={18} className="text-[#3E2723] group-hover:text-[#A1887F] mr-3 mt-0.5 shrink-0 transition-colors duration-500" />
                      <span className="text-sm text-gray-600 group-hover:text-gray-300 transition-colors duration-500">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Copywriting Disclaimer Harga */}
        <motion.div className="mt-12 bg-orange-50/80 border border-orange-100 rounded-2xl p-6 flex items-start text-orange-800 shadow-sm" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
          <Info size={24} className="mr-4 shrink-0 mt-1" />
          <div>
            <h4 className="font-semibold mb-1">Catatan Estimasi Harga</h4>
            <p className="text-sm opacity-90 leading-relaxed">
              Harga yang tertera di atas adalah <strong>estimasi harga awal mulai dari</strong>. Total biaya aktual dapat bervariasi dan akan disesuaikan kembali berdasarkan tingkat kerusakan barang, jenis material premium yang dipilih, serta tingkat kerumitan perbaikan. Hubungi admin kami untuk cek harga pasti.
            </p>
          </div>
        </motion.div>
      </section>

      {/* PORTFOLIO (Lengkung Atas-Bawah & Marquee Auto Scroll) */}
      <section id="portfolio" className="relative py-32 bg-[#3E2723] text-white">
        
        {/* SVG Lengkung Atas */}
        <div className="absolute top-0 left-0 w-full overflow-hidden leading-[0]">
          <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-[60px] md:h-[100px]">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" fill="#FAFAFA"></path>
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-6 md:px-12 mb-12 text-center relative z-10 mt-8">
          <p className="text-xs font-semibold tracking-widest text-[#A1887F] mb-2 uppercase">Dokumentasi</p>
          <h2 className="text-3xl md:text-4xl font-light">Hasil Pekerjaan Kami</h2>
        </div>

        {/* Auto Scroll Marquee Container untuk Foto */}
        <div className="flex whitespace-nowrap mb-6 marquee-container relative z-10 pb-8">
          <div className="flex animate-marquee-left items-center">
            {/* Array diduplikasi agar scroll tidak putus */}
            {[...portfolios, ...portfolios, ...portfolios].map((item, i) => (
              <div key={i} className="inline-block w-[280px] h-[350px] mx-4 relative rounded-3xl overflow-hidden group shadow-2xl shrink-0">
                <img src={item.img} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex items-end p-6">
                  <h3 className="text-white font-medium tracking-wide">{item.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* SVG Lengkung Bawah */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0]">
          <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-[60px] md:h-[100px] rotate-180">
             <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" fill="#F5F5F5"></path>
          </svg>
        </div>
      </section>

      {/* REVIEWS & TESTIMONIALS (MARQUEE & WA SCREENSHOTS) */}
      <section id="testimoni" className="py-24 bg-[#F5F5F5] overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-12 mb-12 text-center">
          <h2 className="text-3xl md:text-4xl font-light mb-4">Dipercaya oleh Ratusan Pelanggan</h2>
          <p className="text-gray-500">Kisah nyata dari mereka yang telah mempercayakan barang kesayangannya.</p>
        </div>

        {/* Marquee Row 1 (Ke Kiri) */}
        <div className="flex whitespace-nowrap mb-6 marquee-container">
          <div className="flex animate-marquee-left">
            {[...reviewsRow1, ...reviewsRow1].map((review, i) => (
              <div key={i} className="inline-block w-[320px] whitespace-normal bg-white p-6 rounded-2xl border border-gray-200 mx-3 shadow-sm shrink-0">
                {renderStars()}
                <p className="text-gray-700 text-sm mb-4 leading-relaxed">"{review.text}"</p>
                <p className="text-xs font-semibold text-gray-500">— {review.author}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Marquee Row 2 (Ke Kanan) */}
        <div className="flex whitespace-nowrap mb-16 marquee-container">
          <div className="flex animate-marquee-right">
            {[...reviewsRow2, ...reviewsRow2].map((review, i) => (
              <div key={i} className="inline-block w-[320px] whitespace-normal bg-white p-6 rounded-2xl border border-gray-200 mx-3 shadow-sm shrink-0">
                {renderStars()}
                <p className="text-gray-700 text-sm mb-4 leading-relaxed">"{review.text}"</p>
                <p className="text-xs font-semibold text-gray-500">— {review.author}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Bukti Chat WA */}
        <div className="max-w-6xl mx-auto px-6 md:px-12">
          <h3 className="text-center text-sm font-semibold tracking-widest text-gray-400 mb-8 uppercase">Bukti Kepuasan Via WhatsApp</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {/* Pakai gambar HP/Chat dummy */}
            {[1, 2, 3, 4].map((i) => (
              <motion.div key={i} className="bg-white rounded-lg p-2 shadow-sm border border-gray-200" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} transition={{ delay: i * 0.1 }}>
                <img src={`https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?q=80&w=400&auto=format&fit=crop`} alt="WA Proof" className="w-full h-[250px] object-cover rounded-md opacity-80 hover:opacity-100 transition-opacity" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* KONTAK & FORM WA (Desain Ala Kunci Eman) */}
      <section id="kontak" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          
          <div className="mb-12">
            <h2 className="text-3xl md:text-5xl font-light mb-4">Hubungi <span className="font-bold text-[#3E2723]">PolesJahit.</span></h2>
            <p className="text-gray-500 max-w-xl">Entah itu masalah sepatu jebol saat urgent, tas kesayangan berjamur, atau keinginan merombak ruang tamu dengan sofa/wall panel baru, kami siap membantu.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* KIRI: Informasi & Maps */}
            <div className="space-y-6">
              <div className="flex bg-[#FAFAFA] p-6 rounded-2xl border border-gray-100 shadow-sm">
                <div className="bg-[#3E2723] text-white p-4 rounded-xl flex items-center justify-center h-14 w-14 mr-4 shrink-0"><Phone size={24} /></div>
                <div>
                  <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">Admin 1 (Sepatu & Tas)</p>
                  <p className="text-xl font-bold text-[#3E2723]">0895-0650-5796</p>
                </div>
              </div>

              <div className="flex bg-[#FAFAFA] p-6 rounded-2xl border border-gray-100 shadow-sm">
                <div className="bg-[#3E2723] text-white p-4 rounded-xl flex items-center justify-center h-14 w-14 mr-4 shrink-0"><Phone size={24} /></div>
                <div>
                  <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">Admin 2 (Sofa & Wall Panel)</p>
                  <p className="text-xl font-bold text-[#3E2723]">0858-1039-0120</p>
                </div>
              </div>

              <div className="flex bg-[#FAFAFA] p-6 rounded-2xl border border-gray-100 shadow-sm">
                <div className="bg-[#3E2723] text-white p-4 rounded-xl flex items-center justify-center h-14 w-14 mr-4 shrink-0"><MapPin size={24} /></div>
                <div>
                  <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">Lokasi Workshop</p>
                  <p className="text-sm font-medium text-gray-700 mb-2">Jl. Radial, Kec. Bukit Kecil, Palembang.</p>
                  <span className="inline-block bg-green-100 text-green-700 text-xs font-bold px-2 py-1 rounded-md">Buka: Jam 09.00 - 17.00 WIB</span>
                </div>
              </div>

              <div className="w-full h-[250px] bg-gray-200 rounded-2xl overflow-hidden border border-gray-200 shadow-sm">
                {/* iframe sudah di-setting default ke Palembang */}
                <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d127504.42171177651!2d104.6603953!3d-2.9547941!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e3b75e8fc27a3e3%3A0x3039d80b220d0c0!2sPalembang%2C%20Palembang%20City%2C%20South%20Sumatra!5e0!3m2!1sen!2sid!4v1708849000000!5m2!1sen!2sid" width="100%" height="100%" style={{ border: 0 }} allowFullScreen={true} loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
              </div>
            </div>

            {/* KANAN: Form Pemesanan WA */}
            <div className="bg-white p-8 md:p-10 rounded-3xl border border-gray-200 shadow-xl relative">
              <h3 className="text-2xl font-bold text-[#3E2723] mb-8">Formulir Panggilan Cepat</h3>
              <form onSubmit={handleWhatsAppSubmit} className="space-y-6">
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Nama Lengkap</label>
                  <input 
                    type="text" required placeholder="Contoh: Budi Santoso"
                    className="w-full px-4 py-3 bg-[#FAFAFA] border border-gray-200 rounded-xl focus:outline-none focus:border-[#3E2723] focus:ring-1 focus:ring-[#3E2723] transition-colors"
                    value={formData.nama} onChange={(e) => setFormData({...formData, nama: e.target.value})}
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Pilih Layanan</label>
                  <select 
                    className="w-full px-4 py-3 bg-[#FAFAFA] border border-gray-200 rounded-xl focus:outline-none focus:border-[#3E2723] focus:ring-1 focus:ring-[#3E2723] transition-colors appearance-none"
                    value={formData.layanan} onChange={(e) => setFormData({...formData, layanan: e.target.value})}
                  >
                    <option value="Klinik Sepatu">Klinik Sepatu</option>
                    <option value="Restorasi Tas">Restorasi Tas</option>
                    <option value="Custom Sofa">Custom & Reparasi Sofa</option>
                    <option value="Wall Panel Busa">Pemasangan Wall Panel Busa</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Alamat / Detail Masalah</label>
                  <textarea 
                    required rows={4} placeholder="Jelaskan detail barang yang rusak dan alamat lengkap Anda..."
                    className="w-full px-4 py-3 bg-[#FAFAFA] border border-gray-200 rounded-xl focus:outline-none focus:border-[#3E2723] focus:ring-1 focus:ring-[#3E2723] transition-colors resize-none"
                    value={formData.detail} onChange={(e) => setFormData({...formData, detail: e.target.value})}
                  ></textarea>
                </div>

                <button type="submit" className="w-full bg-[#25D366] hover:bg-[#1EBE55] text-white font-bold py-4 rounded-xl transition-colors shadow-md flex justify-center items-center">
                  Kirim via WhatsApp <ArrowRight size={18} className="ml-2" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER BARU (Lebih Profesional & Terstruktur) */}
      <footer className="bg-[#1A100F] text-[#E0E0E0] pt-20 pb-10 px-6 md:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <h2 className="text-2xl font-bold text-white mb-4">PolesJahit.</h2>
            <p className="text-sm text-[#A1887F] max-w-sm leading-relaxed mb-6">
              Spesialis restorasi barang berbahan kulit dan fabrik. Kami berkomitmen mengembalikan pesona barang kesayangan Anda dengan teknik artisan tingkat tinggi.
            </p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4 uppercase tracking-wider text-sm">Layanan Cepat</h4>
            <ul className="space-y-3 text-sm text-[#A1887F]">
              <li><a href="#layanan" className="hover:text-white transition-colors">Klinik Sepatu & Tas</a></li>
              <li><a href="#layanan" className="hover:text-white transition-colors">Restorasi Sofa Custom</a></li>
              <li><a href="#layanan" className="hover:text-white transition-colors">Pemasangan Wall Panel</a></li>
              <li><a href="#portfolio" className="hover:text-white transition-colors">Lihat Portfolio</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4 uppercase tracking-wider text-sm">Informasi</h4>
            <ul className="space-y-3 text-sm text-[#A1887F]">
              <li>Senin - Sabtu (09.00 - 17.00)</li>
              <li>Minggu Libur</li>
              <li><a href="#kontak" className="hover:text-white transition-colors underline underline-offset-4">Konsultasi Gratis</a></li>
            </ul>
          </div>
        </div>
        
        {/* Copyright & Socials */}
        <div className="max-w-7xl mx-auto border-t border-[#3E2723] pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-[#A1887F]">
          <p className="mb-4 md:mb-0">© 2026 PolesJahit Artisanal Restoration. All Rights Reserved.</p>
          <div className="flex space-x-6">
             <a href="#" className="hover:text-white transition-colors uppercase tracking-widest font-semibold">Instagram</a>
             <a href="#" className="hover:text-white transition-colors uppercase tracking-widest font-semibold">WhatsApp</a>
          </div>
        </div>
      </footer>

      {/* CSS KHUSUS MARQUEE & HIDE SCROLLBAR */}
      <style jsx global>{`
        .hide-scrollbar::-webkit-scrollbar { display: none; }
        .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        
        .marquee-container { width: 100%; overflow: hidden; }
        
        @keyframes scroll-left { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
        @keyframes scroll-right { 0% { transform: translateX(-50%); } 100% { transform: translateX(0); } }
        
        .animate-marquee-left { animation: scroll-left 40s linear infinite; width: max-content; }
        .animate-marquee-right { animation: scroll-right 40s linear infinite; width: max-content; }
        
        .animate-marquee-left:hover, .animate-marquee-right:hover { animation-play-state: paused; }
      `}</style>
    </div>
  );
}