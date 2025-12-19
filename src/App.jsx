import React, { useState, useRef } from 'react';
import { Heart, Music, Pause, Plane, MapPin, Calendar, Camera, Utensils, Smile, Star, Moon } from 'lucide-react';

// 漂浮元素组件 (星星和月亮)
const FloatingElement = ({ delay, left, type }) => {
  const Icon = type === 'star' ? Star : Moon;
  const size = Math.random() * 16 + 10;
  const duration = Math.random() * 10 + 15; // 更慢的漂浮

  return (
    <div 
      className="absolute top-[-50px] text-yellow-300/80 animate-float pointer-events-none"
      style={{ 
        left: `${left}%`, 
        animationDuration: `${duration}s`,
        animationDelay: `${delay}s`,
        fontSize: `${size}px`
      }}
    >
      <Icon fill="currentColor" size={size} />
    </div>
  );
};

const App = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  // 创建漂浮的星星和月亮
  const floatingElements = Array.from({ length: 30 }).map((_, i) => ({
    id: i,
    left: Math.random() * 100,
    delay: Math.random() * -20, // 初始即在屏幕上
    type: Math.random() > 0.8 ? 'moon' : 'star' // 更多星星，少量月亮
  }));

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(e => console.log("请点击页面以播放音乐"));
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    // 主容器：深色星空背景 + 纹理
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_bottom,_#1b2735_0%,_#090a0f_100%)] flex items-center justify-center overflow-hidden font-sans relative selection:bg-yellow-500/30">
      
      {/* 噪点纹理叠加 */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.15] z-0" style={{backgroundImage: 'url("https://grainy-gradients.vercel.app/noise.svg")'}}></div>

      {/* 漂浮装饰 */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        {floatingElements.map(el => (
          <FloatingElement key={el.id} left={el.left} delay={el.delay} type={el.type} />
        ))}
      </div>

      {/* 背景音乐 */}
      {/* 注意：这里使用了一个示例音频。为了达到最佳效果，请替换为于贞《无限假期》的有效MP3链接。
          由于版权原因，直接提供稳定的歌曲链接比较困难。你可能需要自己托管音频文件。 */}
      <audio ref={audioRef} loop src="/bgm_lmh.mp3" />
      

      <div className="max-w-md w-full mx-4 h-[85vh] relative perspective-1000 z-10">
        
        {/* 音乐开关 */}
        <button 
          onClick={toggleMusic}
          className="absolute top-4 right-4 z-50 bg-gray-900/50 backdrop-blur-md border border-yellow-500/30 p-3 rounded-full shadow-[0_0_15px_rgba(234,179,8,0.3)] hover:bg-gray-800 transition-all text-yellow-400"
        >
          {isPlaying ? <Pause size={20} /> : <Music size={20} className="animate-pulse" />}
        </button>

        {/* 核心容器 */}
        {!isOpen ? (
          // 信封状态
          <div 
            onClick={() => {
              setIsOpen(true);
              setTimeout(() => toggleMusic(), 500);
            }}
            className="w-full h-full flex flex-col items-center justify-center cursor-pointer group"
          >
            <div className="relative w-72 h-52 bg-gradient-to-br from-blue-900 to-indigo-950 rounded-lg shadow-[0_10px_30px_rgba(0,0,0,0.5)] border-2 border-yellow-600/50 flex items-center justify-center overflow-visible transform transition-all duration-700 group-hover:scale-105 group-hover:rotate-1">
              {/* 信封盖子视觉效果 - 增加金色边框 */}
              <div className="absolute -top-12 left-0 w-0 h-0 border-l-[144px] border-l-transparent border-r-[144px] border-r-transparent border-b-[64px] border-b-blue-800/90 drop-shadow-lg origin-bottom transition-all duration-700 group-hover:rotate-x-180 z-20
                before:content-[''] before:absolute before:top-0 before:-left-[144px] before:w-0 before:h-0 before:border-l-[144px] before:border-l-transparent before:border-r-[144px] before:border-r-transparent before:border-b-[64px] before:border-b-yellow-500/20 before:pointer-events-none
              "></div>
              
              {/* 蜡封效果 */}
              <div className="absolute top-[-20px] z-30 group-hover:hidden transition-opacity duration-300">
                <div className="w-12 h-12 bg-red-700 rounded-full border-4 border-red-800 shadow-lg flex items-center justify-center relative">
                  <Heart className="w-6 h-6 text-yellow-100 fill-yellow-100" />
                </div>
              </div>

              <div className="text-yellow-100 text-center z-10 mt-8 font-serif tracking-widest">
                <p className="text-xl font-bold text-yellow-400 drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)]">To: 浪浪</p>
                <p className="text-xs text-yellow-300/70 mt-2">开启我们的五周年华丽篇章</p>
              </div>
            </div>
          </div>
        ) : (
          // 信纸状态
          <div className="bg-[#fffcf5] w-full h-full rounded-xl shadow-[0_0_50px_rgba(234,179,8,0.2)] overflow-hidden flex flex-col animate-fadeInUp relative border-[3px] border-double border-yellow-600/40">
            {/* 复古纸张纹理 */}
            <div className="absolute inset-0 pointer-events-none opacity-40 mix-blend-multiply" style={{backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='4' height='4' viewBox='0 0 4 4'%3E%3Cpath fill='%239C92AC' fill-opacity='0.4' d='M1 3h1v1H1V3zm2-2h1v1H3V1z'%3E%3C/path%3E%3C/svg%3E")`}}></div>
            
            {/* 顶部金色装饰条 */}
            <div className="h-3 w-full bg-gradient-to-r from-yellow-600 via-yellow-400 to-yellow-600 relative">
              <div className="absolute inset-0 opacity-50 bg-[url('https://www.transparenttextures.com/patterns/diamond-upholstery.png')]"></div>
            </div>
            
            {/* 内容滚动区 */}
            <div className="flex-1 overflow-y-auto p-6 space-y-7 text-gray-800 leading-relaxed scrollbar-thin scrollbar-thumb-yellow-500/20 scrollbar-track-transparent z-10">
              
              {/* 标题头 */}
              <div className="text-center border-b border-yellow-600/20 pb-5 mb-2 relative">
                <Star className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 text-yellow-500 fill-yellow-500 w-8 h-8 drop-shadow-md animate-pulse-slow" />
                <h1 className="text-3xl font-serif text-transparent bg-clip-text bg-gradient-to-r from-yellow-700 via-yellow-500 to-yellow-700 font-bold mb-2 pt-4">五周年快乐鸭！</h1>
                <p className="text-sm text-yellow-700/60 font-serif uppercase tracking-[0.2em]">2020 <span className="mx-1 text-yellow-500">•</span> 2025</p>
              </div>

              {/* 正文段落 */}
              <div className="space-y-5 text-[15px] font-serif">
                <p className="first-letter:text-3xl first-letter:font-bold first-letter:text-yellow-700 first-letter:mr-1 first-letter:float-left">
                  亲爱的浪浪：
                </p>
                
                <p>
                  回想过去的这五年，我们一步一个脚印，把每一天都过得充实又温暖。那些细水长流的日子，汇聚成了我们独一无二的青春。
                </p>

                <div className="bg-gradient-to-br from-yellow-50 to-orange-50 p-5 rounded-lg my-6 border border-yellow-200 shadow-[inset_0_0_10px_rgba(234,179,8,0.1)] relative overflow-hidden">
                  <div className="absolute top-0 right-0 -mt-4 -mr-4 text-yellow-100 opacity-50 pointer-events-none">
                    <Calendar size={80} />
                  </div>
                  <h3 className="font-bold text-yellow-800 mb-3 flex items-center gap-2 text-lg relative z-10">
                    <span className="text-yellow-500"><Calendar size={20} /></span> 2025 这一年
                  </h3>
                  <p className="italic text-gray-700 relative z-10">
                    从巴黎和圣马洛的足迹，陪你参加 IEEE VR，到探讨去留的艰难决定，还有和大宝室友们的聚会...
                  </p>
                  <div className="mt-3 text-sm text-yellow-700 font-semibold relative z-10 flex items-center">
                    <Heart size={14} className="mr-1 fill-yellow-600 text-yellow-600" /> 虽然有过磕绊，但让我们更紧密地长在了一起。
                  </div>
                </div>

                <p>
                  在这五年里：我最想说一声谢谢。谢谢你一直以来无条件的支持，是你用耐心和爱，把当初那个有点玩世不恭的小孩，一点点“重塑”成了今天这个懂得换位思考的辰哥。
                </p>

                <p>
                  当然，我也在努力成长！留学生活逼出来的厨艺（虽然还没让你尝到），是我们以后过日子的调味剂。最让我感到幸福的是我们心照不宣的默契，这让我感到无比踏实。
                </p>

                {/* 异地恋视觉化 - 华丽版 */}
                <div className="py-6 flex items-center justify-between px-4 bg-yellow-500/5 rounded-xl border border-yellow-500/10">
                  <div className="text-center">
                    <span className="block text-2xl font-bold text-yellow-800 font-serif">北京</span>
                    <span className="text-xs text-yellow-700/60 uppercase tracking-wider">Beijing</span>
                  </div>
                  <div className="flex-1 mx-6 relative h-[2px] bg-gradient-to-r from-yellow-200 via-yellow-500 to-yellow-200">
                    <Plane className="absolute -top-3 left-1/2 -translate-x-1/2 text-yellow-600 fill-yellow-400 drop-shadow-md animate-fly" size={28} />
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 flex flex-col items-center">
                        <span className="text-xs text-yellow-800 font-bold bg-yellow-100 px-2 py-0.5 rounded-full shadow-sm mb-1 whitespace-nowrap">10,600km</span>
                        <span className="text-[10px] text-yellow-700/70 uppercase tracking-wide">13h 时差</span>
                    </div>
                  </div>
                  <div className="text-center">
                    <span className="block text-2xl font-bold text-yellow-800 font-serif">安娜堡</span>
                    <span className="text-xs text-yellow-700/60 uppercase tracking-wider">Ann Arbor</span>
                  </div>
                </div>
                <p className="text-center text-sm font-medium text-yellow-700 mt-2 italic">
                  “ 距离见证了我们心里一直有彼此 ”
                </p>

                {/* To-Do List - 华丽版 */}
                <div className="mt-8 relative">
                  <div className="absolute inset-0 flex items-center" aria-hidden="true">
                    <div className="w-full border-t border-yellow-600/20"></div>
                  </div>
                  <div className="relative flex justify-center">
                    <span className="px-4 bg-[#fffcf5] text-lg font-serif text-yellow-800 font-bold flex items-center gap-2">
                        <Star size={16} className="text-yellow-500 fill-yellow-500" /> Our To-Do List <Star size={16} className="text-yellow-500 fill-yellow-500" />
                    </span>
                  </div>
                  
                  <ul className="mt-6 space-y-4">
                    <TodoItem icon={<Utensils size={16}/>} text="江南小巷里的馄饨" />
                    <TodoItem icon={<Smile size={16}/>} text="定制最有韵味的旗袍" />
                    <TodoItem icon={<Camera size={16}/>} text="拍汉唐明不同形制的汉服大片" />
                    <TodoItem icon={<MapPin size={16}/>} text="望京西餐 & 长隆动物 & 意大利古董市场" />
                  </ul>
                </div>

                <p className="mt-8 text-lg text-center font-serif text-yellow-900/90 leading-relaxed">
                  亲爱的大宝，五年只是序章。<br/>未来还有无数精彩的章节等着我们。<br/>让我们继续前行，一起向着更美好的明天冲鸭！
                </p>
              </div>

              {/* 落款 */}
              <div className="mt-10 mb-16 text-right">
                <div className="inline-block text-center">
                    <p className="font-serif text-xl text-yellow-800 font-bold mb-1">永远爱你的：辰哥</p>
                    <div className="h-px w-full bg-yellow-600/30 mb-1"></div>
                    <p className="text-sm text-yellow-700/70 font-serif tracking-widest">2025.12.19</p>
                </div>
              </div>
            </div>
            
            {/* 底部装饰 */}
            <div className="h-4 w-full bg-gradient-to-r from-yellow-600 via-yellow-400 to-yellow-600 relative shrink-0">
                 <div className="absolute inset-0 opacity-50 bg-[url('https://www.transparenttextures.com/patterns/diamond-upholstery.png')]"></div>
            </div>
          </div>
        )}
      </div>

      <style>{`
        @keyframes float {
          0% { transform: translateY(0) rotate(0deg); opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { transform: translateY(100vh) rotate(180deg); opacity: 0; }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(40px) scale(0.95); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes fly {
          0%, 100% { transform: translate(-50%, -50%) scale(1); }
          50% { transform: translate(-50%, -55%) scale(1.1); }
        }
        .animate-float {
          animation-name: float;
          animation-timing-function: ease-in-out;
          animation-iteration-count: infinite;
        }
        .animate-fadeInUp {
          animation: fadeInUp 1s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        .animate-fly {
            animation: fly 3s ease-in-out infinite;
        }
        .animate-pulse-slow {
            animation: pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
        /* 自定义滚动条 */
        .scrollbar-thin::-webkit-scrollbar {
            width: 6px;
        }
        .scrollbar-thin::-webkit-scrollbar-track {
            background: transparent;
        }
        .scrollbar-thin::-webkit-scrollbar-thumb {
            background-color: rgba(234, 179, 8, 0.3);
            border-radius: 20px;
        }
      `}</style>
    </div>
  );
};

// 小组件：To-Do List 条目 - 华丽版
const TodoItem = ({ text, icon }) => (
  <li className="flex items-center gap-4 p-3 rounded-lg border border-yellow-600/10 bg-gradient-to-r from-[#fffcf5] to-yellow-50/50 shadow-sm transition-all hover:shadow-md hover:border-yellow-600/30 hover:-translate-y-0.5 group">
    <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gradient-to-br from-yellow-100 to-yellow-300 text-yellow-700 shadow-inner group-hover:scale-110 transition-transform">
        {icon}
    </div>
    <span className="flex-1 font-serif text-gray-800 text-[15px] group-hover:text-yellow-900 transition-colors">{text}</span>
    <div className="w-6 h-6 rounded-full border-2 border-yellow-300/50 flex items-center justify-center bg-white/50 group-hover:border-yellow-500 transition-colors">
      <div className="w-3 h-3 bg-yellow-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-sm"></div>
    </div>
  </li>
);

export default App;