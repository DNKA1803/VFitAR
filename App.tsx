
import React, { useState, useEffect } from 'react';
import { 
  Menu, 
  X, 
  Zap, 
  Globe, 
  Palette, 
  Lock, 
  Heart, 
  Target,
  ExternalLink,
  Diamond,
  Layers,
  Sparkles
} from 'lucide-react';

// --- Logo Component (Mocking the provided image) ---
const VFITLogo: React.FC<{ light?: boolean }> = ({ light = false }) => (
  <div className="flex flex-col items-center">
    <div className="relative flex items-center justify-center">
      <span className={`text-4xl font-serif font-bold ${light ? 'text-white' : 'text-[#003366]'} tracking-tighter`}>
        VF
      </span>
      {/* Decorative Gold Swoosh */}
      <svg className="absolute -bottom-1 -right-2 w-12 h-6" viewBox="0 0 100 50">
        <path 
          d="M10 40 Q 50 10 90 20" 
          stroke="#c5a059" 
          strokeWidth="4" 
          fill="transparent" 
          strokeLinecap="round"
        />
        <circle cx="95" cy="15" r="3" fill="#c5a059" />
      </svg>
    </div>
    <div className="mt-1 flex flex-col items-center leading-none">
      <span className="text-lg font-bold text-[#c5a059] tracking-[0.2em] uppercase">VFIT</span>
      <span className={`text-[6px] font-medium ${light ? 'text-gray-300' : 'text-gray-500'} uppercase tracking-widest text-center`}>
        Giải pháp thử trang sức trực tuyến
      </span>
    </div>
  </div>
);

// --- Header Component ---
const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Trang chủ', href: '#home' },
    { name: 'Giới thiệu', href: '#about' },
    { name: 'Sản phẩm', href: '#products' },
    { name: 'Thử ngay', href: '#tryon' },
    { name: 'Tính năng', href: '#features' },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b ${
        isScrolled 
        ? 'py-2 bg-white/90 backdrop-blur-md border-gray-200 shadow-sm' 
        : 'py-6 bg-transparent border-transparent'
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        <a href="#home" className="hover:scale-105 transition-transform">
          <VFITLogo />
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-10">
          {navItems.map((item) => (
            <a 
              key={item.name} 
              href={item.href}
              className="relative text-xs font-bold text-gray-600 hover:text-[#003366] transition-colors group uppercase tracking-widest"
            >
              {item.name}
              <span className="absolute -bottom-2 left-0 w-0 h-0.5 gold-bg transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
        </nav>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-[#003366] p-2 hover:bg-gray-100 rounded-lg transition-colors"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Nav Menu */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white py-8 px-6 space-y-6 border-b border-gray-200 animate-fade-in shadow-xl">
          {navItems.map((item) => (
            <a 
              key={item.name} 
              href={item.href}
              onClick={() => setIsMenuOpen(false)}
              className="block text-xl font-bold text-gray-700 hover:text-[#003366] border-l-4 border-transparent hover:border-[#c5a059] pl-4 transition-all"
            >
              {item.name}
            </a>
          ))}
        </div>
      )}
    </header>
  );
};

// --- Hero Section ---
const Hero: React.FC = () => {
  const demoUrl = "https://tintvto.com/?customer_product_skus=DEMO_10000001";

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 bg-white">
      {/* Soft Background Decorations */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#003366]/5 blur-[150px] rounded-full floating-circle"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#c5a059]/10 blur-[150px] rounded-full floating-circle-delayed"></div>

      <div className="container mx-auto px-6 text-center relative z-10">
        <div className="animate-slide-up space-y-8">
          <div className="inline-block px-4 py-1.5 rounded-full bg-gray-50 border border-gray-100 text-xs font-bold tracking-widest uppercase text-gray-500 mb-4 shadow-sm">
            Future of Jewelry Retail
          </div>
          <h1 className="text-6xl md:text-9xl font-black tracking-tighter leading-none text-[#003366]">
            THỬ TRANG SỨC<br />
            <span className="gradient-text">VỚI VFIT AR</span>
          </h1>
          <p className="text-lg md:text-2xl text-gray-600 max-w-2xl mx-auto leading-relaxed font-light">
            Nền tảng công nghệ thực tế ảo tăng cường hàng đầu giúp bạn thử và chọn trang sức hoàn mỹ nhất.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-4">
            <a 
              href={demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative px-10 py-5 gradient-bg rounded-xl text-lg font-bold text-white transition-all hover:scale-105 active:scale-95 shadow-xl hover:shadow-[#003366]/30"
            >
              Trải nghiệm ngay
              <Sparkles className="inline-block ml-2 group-hover:animate-bounce" size={20} />
            </a>
            <a 
              href="#about" 
              className="px-10 py-5 bg-white border border-gray-200 text-[#003366] rounded-xl text-lg font-medium hover:bg-gray-50 hover:border-gray-300 transition-all shadow-sm"
            >
              Tìm hiểu thêm
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

// --- About Section ---
const About: React.FC = () => {
  return (
    <section id="about" className="py-32 bg-[#fcfcf9] relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="space-y-10 animate-slide-up">
            <div>
              <h2 className="text-sm font-bold text-[#c5a059] uppercase tracking-widest mb-4">Chúng tôi là ai?</h2>
              <h3 className="text-4xl md:text-5xl font-bold text-[#003366] leading-tight">Lý do VFIT ra đời</h3>
            </div>
            
            <div className="space-y-6 text-gray-600 text-lg leading-relaxed font-light">
              <div className="p-8 bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                <p className="text-[#003366] font-bold mb-3">Vấn đề của mua sắm online:</p>
                <p>Khách hàng thường gặp khó khăn khi không thể hình dung chính xác trang sức sẽ trông ra sao trên tay hay cổ của mình, dẫn đến sự thiếu tự tin khi quyết định mua hàng.</p>
              </div>
              
              <p>
                <strong className="text-[#003366]">VFIT</strong> cung cấp một giải pháp công nghệ cao cấp, giúp xóa bỏ rào cản địa lý và thời gian, mang lại sự an tâm tuyệt đối cho người tiêu dùng.
              </p>
              
              <div className="flex items-center gap-4 text-[#c5a059] font-bold">
                <div className="w-12 h-0.5 gold-bg"></div>
                Tiên phong chuẩn mực thử trang sức 3D.
              </div>
            </div>
          </div>

          <div className="relative flex justify-center">
            <div className="absolute inset-0 bg-[#c5a059]/5 blur-[100px] rounded-full"></div>
            <div className="relative z-10 p-12 bg-white rounded-[60px] border border-gray-100 shadow-2xl transform -rotate-2 hover:rotate-0 transition-all duration-700 group">
               <div className="text-[140px] filter drop-shadow-2xl group-hover:scale-110 transition-transform duration-500">
                💎
               </div>
               <div className="absolute -bottom-8 -right-8 gold-bg p-8 rounded-[30px] shadow-2xl">
                 <Layers className="text-white" size={40} />
               </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// --- Products Section ---
const Products: React.FC = () => {
  const products = [
    { emoji: '💍', name: 'Nhẫn', desc: 'Từ nhẫn cưới đến nhẫn thời trang, mô phỏng hoàn mỹ trên từng ngón tay.', color: 'from-gray-50 to-gray-100' },
    { emoji: '👑', name: 'Dây chuyền', desc: 'Mô phỏng chân thực độ bóng và độ rủ của dây chuyền kim cương.', color: 'from-gray-50 to-gray-100' },
    { emoji: '📿', name: 'Vòng tay', desc: 'Tracking cổ tay đa điểm, linh hoạt theo từng cử động nhỏ nhất.', color: 'from-gray-50 to-gray-100' },
  ];

  return (
    <section id="products" className="py-32 bg-white">
      <div className="container mx-auto px-6 text-center">
        <div className="max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl md:text-6xl font-black mb-6 text-[#003366]">Dòng sản phẩm chính</h2>
          <p className="text-gray-500 text-lg font-light leading-relaxed">Khám phá công nghệ AR tinh vi nhất dành cho các dòng trang sức cao cấp tại VFIT.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {products.map((p, idx) => (
            <div 
              key={idx} 
              className={`group relative overflow-hidden bg-gradient-to-br ${p.color} p-1 rounded-[45px] hover:scale-[1.03] transition-all duration-500 shadow-sm hover:shadow-xl`}
            >
              <div className="bg-white p-14 rounded-[43px] h-full border border-gray-50 flex flex-col items-center">
                <div className="text-8xl mb-8 group-hover:scale-110 transition-transform duration-500 drop-shadow-lg">{p.emoji}</div>
                <h3 className="text-2xl font-black mb-4 text-[#003366]">{p.name}</h3>
                <p className="text-gray-500 leading-relaxed font-light text-center">{p.desc}</p>
                <div className="mt-10 pt-8 border-t border-gray-100 w-full opacity-0 group-hover:opacity-100 transition-opacity">
                  <button className="text-xs font-bold text-[#c5a059] hover:underline uppercase tracking-[0.2em]">Xem chi tiết</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- Try On Section ---
const TryOn: React.FC = () => {
  const demoUrl = "https://tintvto.com/?customer_product_skus=DEMO_10000001";

  return (
    <section id="tryon" className="py-32 bg-[#fcfcf9] relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto bg-white border border-gray-100 rounded-[60px] overflow-hidden relative z-10 shadow-2xl flex flex-col lg:flex-row">
          <div className="p-14 md:p-24 flex-1 flex flex-col justify-center space-y-10">
            <div className="inline-flex items-center gap-3 text-[#c5a059] font-bold tracking-[0.3em] text-xs uppercase">
              <span className="w-2.5 h-2.5 rounded-full bg-[#c5a059] animate-ping"></span>
              Live AR Experience
            </div>
            <h2 className="text-5xl md:text-8xl font-black text-[#003366] leading-none tracking-tighter">
              VFIT <br />
              <span className="text-[#c5a059]">TRY ON</span>
            </h2>
            <p className="text-gray-500 text-xl font-light leading-relaxed max-w-md">
              Ấn vào nút trải nghiệm để bước vào không gian thử đồ 3D đẳng cấp và trực quan.
            </p>
            <div className="pt-6">
              <a 
                href={demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-5 px-14 py-7 gradient-bg rounded-2xl text-xl font-black text-white shadow-2xl hover:scale-105 hover:shadow-[#003366]/40 transition-all active:scale-95 group"
              >
                Bắt đầu thử ngay
                <ExternalLink size={28} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </a>
            </div>
          </div>
          
          <div className="lg:w-[45%] bg-gray-50 flex items-center justify-center p-20 border-l border-gray-100">
            <div className="relative w-full aspect-square max-w-sm flex items-center justify-center">
              <div className="absolute inset-0 border-4 border-dashed border-[#c5a059]/20 rounded-[80px] animate-spin-slow"></div>
              <div className="absolute inset-8 border-4 border-dashed border-[#003366]/10 rounded-[60px] animate-spin-slow-reverse"></div>
              <div className="relative z-10 p-12 bg-white rounded-[50px] shadow-2xl border border-gray-100">
                <Sparkles className="text-[#c5a059] w-24 h-24 animate-pulse" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// --- Features Section ---
const Features: React.FC = () => {
  const features = [
    { icon: <Target className="text-[#003366]" />, name: 'Chính xác cao', desc: 'Tracking hơn 100 điểm chạm để đảm bảo trang sức luôn nằm đúng vị trí.' },
    { icon: <Zap className="text-[#c5a059]" />, name: 'Phản hồi tức thì', desc: 'Không có độ trễ, hình ảnh phản chiếu mượt mà chuẩn 60fps.' },
    { icon: <Globe className="text-[#003366]" />, name: 'Dễ dàng truy cập', desc: 'Sử dụng trực tiếp qua web, không cần tải bất kỳ ứng dụng nào.' },
    { icon: <Palette className="text-[#c5a059]" />, name: 'Vật liệu siêu thực', desc: 'Phản chiếu ánh sáng theo môi trường thực giúp kim cương lấp lánh như thật.' },
    { icon: <Lock className="text-[#003366]" />, name: 'Riêng tư & Bảo mật', desc: 'Chúng tôi không lưu trữ khuôn mặt hay bất kỳ dữ liệu cá nhân nào.' },
    { icon: <Heart className="text-[#c5a059]" />, name: 'Trải nghiệm cá nhân', desc: 'Gợi ý kích thước nhẫn và chiều dài dây chuyền phù hợp với vóc dáng bạn.' },
  ];

  return (
    <section id="features" className="py-32 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <h2 className="text-4xl md:text-5xl font-black mb-6 text-[#003366] uppercase tracking-tighter">Tính năng vượt trội</h2>
          <div className="w-24 h-1 gold-bg mx-auto"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-14">
          {features.map((f, idx) => (
            <div key={idx} className="group relative p-10 rounded-[40px] bg-[#fcfcf9] border border-gray-100 hover:bg-white hover:shadow-xl transition-all duration-500">
              <div className="w-16 h-16 mb-8 rounded-2xl bg-white shadow-sm flex items-center justify-center group-hover:scale-110 group-hover:shadow-md transition-all duration-500">
                {f.icon}
              </div>
              <h3 className="text-xl font-black mb-4 text-[#003366]">{f.name}</h3>
              <p className="text-gray-500 font-light leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- Footer Component ---
const Footer: React.FC = () => {
  return (
    <footer className="bg-[#1a1a1a] py-24">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-20 mb-20">
          <div className="space-y-8">
            <VFITLogo light />
            <p className="text-gray-500 font-light leading-relaxed">
              VFIT AR dẫn đầu cuộc cách mạng trải nghiệm mua sắm trang sức. Chúng tôi mang đến sự hoàn mỹ từ những chi tiết nhỏ nhất.
            </p>
          </div>
          <div>
            <h4 className="text-white font-bold mb-8 uppercase tracking-widest text-sm">Điều hướng</h4>
            <ul className="space-y-5 text-gray-500">
              <li><a href="#home" className="hover:text-[#c5a059] transition-colors">Trang chủ</a></li>
              <li><a href="#about" className="hover:text-[#c5a059] transition-colors">Giới thiệu</a></li>
              <li><a href="#products" className="hover:text-[#c5a059] transition-colors">Sản phẩm</a></li>
              <li><a href="#tryon" className="hover:text-[#c5a059] transition-colors">Thử ngay</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-8 uppercase tracking-widest text-sm">Kết nối với VFIT</h4>
            <ul className="space-y-5 text-gray-500 font-light">
              <li>Email: contact@vfit.vn</li>
              <li>Hotline: 1900 xxxx</li>
              <li>Địa chỉ: TP. Hồ Chí Minh, Việt Nam</li>
            </ul>
          </div>
        </div>
        
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] text-gray-600 uppercase tracking-[0.4em] font-medium">
          <div>&copy; {new Date().getFullYear()} VFIT AR TECHNOLOGY. ALL RIGHTS RESERVED.</div>
          <div className="flex gap-10">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

// --- Main App Component ---
const App: React.FC = () => {
  return (
    <div className="min-h-screen selection:bg-[#c5a059] selection:text-white overflow-x-hidden">
      <Header />
      <main>
        <Hero />
        <About />
        <Products />
        <TryOn />
        <Features />
      </main>
      <Footer />

      <style>{`
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(60px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes spin-slow-reverse {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
        .animate-slide-up {
          animation: slide-up 1.2s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .animate-fade-in {
          animation: fade-in 0.8s ease-out forwards;
        }
        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }
        .animate-spin-slow-reverse {
          animation: spin-slow-reverse 15s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default App;
