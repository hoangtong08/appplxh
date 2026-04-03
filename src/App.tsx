import React from 'react';
import { 
  Search, 
  Bell, 
  Home, 
  Mic, 
  Grid, 
  Menu, 
  Wifi, 
  Battery, 
  Signal,
  BookOpen,
  Gavel,
  Newspaper,
  Headphones,
  ChevronRight
} from 'lucide-react';
import { motion } from 'motion/react';

export default function App() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-0 md:p-4 font-sans">
      {/* Mobile Frame Container */}
      <div className="w-full max-w-[400px] h-[850px] bg-white shadow-2xl rounded-[3rem] overflow-hidden border-[8px] border-slate-800 relative flex flex-col">
        
        {/* Status Bar */}
        <div className="px-8 pt-4 pb-2 flex justify-between items-center text-xs font-bold">
          <span>08:59</span>
          <div className="flex items-center gap-1.5">
            <Signal size={14} />
            <Wifi size={14} />
            <div className="flex items-center gap-0.5 border border-black/20 rounded-sm px-0.5">
              <span className="text-[8px]">100%</span>
              <Battery size={14} className="rotate-0" />
            </div>
          </div>
        </div>

        {/* Top Header */}
        <header className="px-4 py-2 flex items-center justify-between border-b border-gray-100">
          <div className="flex items-center gap-1">
            <div className="w-6 h-6 bg-red-600 rounded-sm flex items-center justify-center shrink-0">
              <Home size={14} className="text-white" />
            </div>
            <img 
              src="https://phapluatxahoi.kinhtedothi.vn/images/logo.png" 
              alt="Logo Pháp luật và Xã hội" 
              className="h-6 object-contain"
              referrerPolicy="no-referrer"
              onError={(e) => {
                // Fallback if the direct link fails
                (e.target as HTMLImageElement).src = "https://picsum.photos/seed/plxh-logo/150/40";
              }}
            />
          </div>
          <div className="flex items-center gap-3 text-gray-600">
            <Search size={20} />
            <Bell size={20} />
            <button className="text-xs font-bold bg-green-700 text-white px-3 py-1 rounded-full">
              Đăng nhập
            </button>
          </div>
        </header>

        {/* Navigation Tabs */}
        <nav className="flex overflow-x-auto no-scrollbar px-4 py-3 gap-6 text-sm font-bold text-gray-500 border-b border-gray-500/10">
          <span className="text-slate-900 border-b-2 border-slate-900 pb-1 whitespace-nowrap">Mới nhất</span>
          <span className="whitespace-nowrap">Tiêu điểm</span>
          <span className="whitespace-nowrap">Luật Thủ đô</span>
          <span className="whitespace-nowrap">Vinh danh</span>
        </nav>

        {/* Main Content Area */}
        <div className="flex-1 overflow-y-auto no-scrollbar bg-white">
          
          {/* Newspaper Masthead */}
          <div className="p-4 border-b border-gray-100">
            <div className="flex justify-between items-start mb-2">
              <div className="flex flex-col gap-1">
                <img 
                  src="https://phapluatxahoi.kinhtedothi.vn/images/logo.png" 
                  alt="Logo Pháp luật và Xã hội" 
                  className="h-12 object-contain self-start"
                  referrerPolicy="no-referrer"
                />
                <div className="flex flex-col">
                  <span className="text-[9px] font-bold text-gray-500 uppercase leading-tight">Ấn phẩm của cơ quan Báo</span>
                  <span className="text-[9px] font-bold text-gray-500 uppercase leading-tight">và phát thanh truyền hình Hà Nội</span>
                </div>
              </div>
              <div className="text-right flex flex-col items-end">
                <span className="text-[10px] font-bold text-red-600 uppercase">Thứ Ba</span>
                <span className="text-[10px] font-bold text-gray-600">Số 28 ngày 13-7-2021</span>
                <span className="text-[8px] text-gray-400">(28 - NĂM THỨ 1)</span>
                <div className="mt-1 bg-red-600 text-white text-[8px] px-2 py-0.5 rounded-sm font-bold">
                  Đường dây nóng: 09888 111 23
                </div>
              </div>
            </div>

            {/* Small News Grid */}
            <div className="grid grid-cols-3 gap-2 mt-4">
              {[
                { id: 2, title: "75 năm hào hùng truyền thống lực lượng An ninh Nhân dân" },
                { id: 3, title: "Tiếp tục quyết tâm cao hơn trong công tác phòng chống Covid-19" },
                { id: 6, title: "CƠ CHẾ HÒA GIẢI NGOÀI TỐ TỤNG: Ưu thế nổi bật khiến người dân ngày càng tin tưởng" }
              ].map((item) => (
                <div key={item.id} className="flex flex-col gap-1">
                  <div className="flex items-start gap-1">
                    <span className="bg-red-600 text-white text-[10px] font-bold px-1 rounded-sm leading-none">{item.id}</span>
                    <p className="text-[8px] font-bold leading-tight line-clamp-3">{item.title}</p>
                  </div>
                  <div className="aspect-video bg-gray-200 rounded-sm overflow-hidden">
                    <img 
                      src={`https://picsum.photos/seed/news${item.id}/200/120`} 
                      className="w-full h-full object-cover grayscale" 
                      alt="news"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Main Headline */}
          <div className="p-4">
            <h2 className="text-2xl font-black text-red-600 uppercase text-center leading-tight mb-4 tracking-tight">
              Các lực lượng y tế trên cả nước nỗ lực hỗ trợ miền Nam chống dịch
            </h2>
            
            <div className="relative aspect-[4/3] bg-gray-100 rounded-lg overflow-hidden mb-2 shadow-inner">
              <img 
                src="https://picsum.photos/seed/medical/800/600" 
                className="w-full h-full object-cover grayscale contrast-125" 
                alt="Main news"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-black/40 backdrop-blur-sm p-2">
                <p className="text-[8px] text-white italic">Đoàn công tác của Bộ Y tế kiểm tra công tác phòng dịch tại Khu chế xuất và công nghiệp TP.HCM</p>
              </div>
            </div>
            <div className="flex justify-end">
              <span className="text-[10px] font-bold text-red-600 flex items-center italic">
                Trang 4-5 <ChevronRight size={10} />
              </span>
            </div>
          </div>

          {/* Secondary News Snippets */}
          <div className="px-4 py-2 border-t border-gray-100 grid grid-cols-2 gap-4">
            <div className="border-r border-gray-100 pr-2">
              <h4 className="text-[10px] font-bold text-blue-800 mb-1">Hà Nội chính thức mở cổng đăng ký tuyển sinh trực tuyến lớp 1</h4>
              <p className="text-[8px] text-gray-400 italic">Thời gian từ ngày 1/7 đến...</p>
            </div>
            <div>
              <div className="flex items-center gap-1 mb-1">
                <div className="w-1 h-3 bg-red-600"></div>
                <span className="text-[8px] font-bold uppercase text-gray-500">Góc nhìn</span>
              </div>
              <h4 className="text-[10px] font-bold text-slate-800">Vắc-xin và trách nhiệm cộng đồng của...</h4>
            </div>
          </div>

          {/* Action Grid Buttons */}
          <div className="p-6 bg-slate-50 grid grid-cols-2 gap-4">
            {[
              { label: "CẨM NANG HÒA GIẢI", icon: <BookOpen className="text-orange-500" size={32} />, color: "text-blue-900" },
              { label: "TỦ SÁCH PHÁP LUẬT", icon: <Gavel className="text-yellow-600" size={32} />, color: "text-blue-900" },
              { label: "CẨM NANG HÒA GIẢI", icon: <BookOpen className="text-orange-500" size={32} />, color: "text-blue-900" },
              { label: "CẨM NANG HÒA GIẢI", icon: <Gavel className="text-yellow-600" size={32} />, color: "text-blue-900" },
            ].map((btn, idx) => (
              <motion.button 
                key={idx}
                whileTap={{ scale: 0.95 }}
                className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 flex flex-col items-center justify-center gap-2 text-center"
              >
                {btn.icon}
                <span className={`text-[10px] font-black leading-tight ${btn.color}`}>{btn.label}</span>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Bottom Navigation */}
        <footer className="bg-white border-t border-gray-200 px-4 py-2 flex justify-between items-center">
          <div className="flex flex-col items-center gap-1 text-slate-900">
            <Newspaper size={20} />
            <span className="text-[10px] font-bold">Tin tức</span>
          </div>
          <div className="flex flex-col items-center gap-1 text-gray-400">
            <Headphones size={20} />
            <span className="text-[10px] font-bold">Podcast</span>
          </div>
          <div className="relative -top-4">
            <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center shadow-lg border-4 border-white">
              <Mic size={24} className="text-white" />
            </div>
          </div>
          <div className="flex flex-col items-center gap-1 text-gray-400">
            <Grid size={20} />
            <span className="text-[10px] font-bold">Tiện ích</span>
          </div>
          <div className="flex flex-col items-center gap-1 text-gray-400">
            <Menu size={20} />
            <span className="text-[10px] font-bold">Menu</span>
          </div>
        </footer>

        {/* Home Indicator */}
        <div className="h-1.5 w-32 bg-gray-300 rounded-full mx-auto mb-2"></div>
      </div>
    </div>
  );
}
