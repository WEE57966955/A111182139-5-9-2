/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Youtube, Mail, ExternalLink, Github, ChevronRight, User, BookOpen, Layers } from "lucide-react";
import { useState, useEffect } from "react";

const SECTION_ANIMATION = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: "easeOut" }
};

export default function App() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const itinerary = [
    {
      day: "Day 2",
      title: "綠色生態與無菜單饗宴",
      date: "4/4 (SAT)",
      items: [
        { time: "08:30", name: "金得春捲 (傳統潤餅)", price: 100, desc: "飲食：清明節應吃必吃的美食，體驗道地台南甜味。" },
        { time: "10:00", name: "四草綠色隧道", price: 200, desc: "門票：搭乘竹筏欣賞絕美的紅樹林生態 (2026標準票價)。" },
        { time: "13:00", name: "安平古堡 / 樹屋", price: 100, desc: "門票：漫步安平老街，一票參觀兩處歷史古蹟。" },
        { time: "15:00", name: "文章牛肉湯午餐", price: 400, desc: "飲食：台南溫體牛代表，包含熱炒配菜，飽足感滿分。" },
        { time: "19:00", name: "筑馨居 (無菜單)", price: 900, desc: "飲食：清代百年老厝私廚 (注意：需於21天前完成預約)。" },
        { time: "21:00", name: "中西區老宅民宿", price: 2500, desc: "住宿：精選台南道地氛圍老宅。" }
      ]
    },
    {
      day: "Day 3",
      title: "藝文洗禮與雙城移動",
      date: "4/5 (SUN)",
      items: [
        { time: "09:30", name: "奇美博物館", price: 580, desc: "門票：參觀2026年度重量級「埃及特展」，欣賞壯觀展品。" },
        { time: "12:30", name: "十鼓仁糖文創園區", price: 509, desc: "門票：2026全票價格，體驗百年糖廠改造的工業風與極限設施。" },
        { time: "16:30", name: "移動至高雄 (區間車)", price: 60, desc: "交通：從台南火車站搭乘台鐵區間車，輕鬆直達新左營站。" },
        { time: "19:00", name: "碳佐麻里 (燒肉)", price: 1800, desc: "飲食：朝聖燒肉南霸天！於時代店或美術館店享用頂級和牛。" },
        { time: "21:00", name: "亞灣區海景飯店", price: 3500, desc: "住宿：入住高雄港灣，窗外即是流音中心絕美夜景 (連假巔峰價)。" }
      ]
    }
  ];

  return (
    <div className="min-h-screen selection:bg-blue-100 selection:text-blue-900">
      {/* Navbar */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "glass border-b border-gray-200 py-3" : "py-6"}`}>
        <div className="max-w-6xl mx-auto px-6 flex justify-between items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-lg font-semibold tracking-tight uppercase"
          >
            A111182139
          </motion.div>
          <div className="hidden md:flex gap-8 text-sm font-medium text-gray-600">
            <a href="#about" className="hover:text-blue-600 transition-colors">關於我</a>
            <a href="#travel" className="hover:text-blue-600 transition-colors">旅行規劃</a>
            <a href="#projects" className="hover:text-blue-600 transition-colors">作品集</a>
            <a href="#videos" className="hover:text-blue-600 transition-colors">影片紀錄</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative rounded-3xl overflow-hidden bg-white border border-gray-200 shadow-sm p-8 md:p-16 flex flex-col md:flex-row items-center gap-12"
          >
            <div className="relative z-10 flex-1">
              <motion.span 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-block px-3 py-1 bg-blue-50 text-blue-600 text-xs font-bold uppercase tracking-wider rounded-full mb-6"
              >
                學生個人作品集
              </motion.span>
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-4xl md:text-6xl font-bold tracking-tighter text-gray-900 leading-[1.1] mb-8"
              >
                探索創意與技術的 <br/><span className="text-blue-600 underline decoration-blue-200 underline-offset-8">交界點</span>
              </motion.h1>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="text-lg text-gray-500 max-w-md leading-relaxed mb-10"
              >
                歡迎來到我的個人網站。這裡展示了我在學術、設計以及技術應用上的成果。
              </motion.p>
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="flex flex-wrap gap-4"
              >
                <a href="#projects" className="px-8 py-4 bg-gray-900 text-white rounded-xl font-medium hover:bg-gray-800 transition-all flex items-center gap-2 group">
                  查看作品 <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </a>
                <a href="#travel" className="px-8 py-4 bg-gray-100 text-gray-900 rounded-xl font-medium hover:bg-gray-200 transition-all">
                  旅行規劃
                </a>
              </motion.div>
            </div>
            
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="flex-shrink-0 w-64 h-64 md:w-80 md:h-80 rounded-2xl overflow-hidden shadow-2xl relative group"
            >
              <img 
                src="/profile.jpg" 
                alt="Avatar" 
                className="w-full h-full object-cover transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 border-4 border-white/20 m-4 rounded-xl pointer-events-none" />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* About Section - Detailed Self Introduction */}
      <section id="about" className="py-32 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <motion.div {...SECTION_ANIMATION}>
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-xs font-bold uppercase tracking-widest mb-6">
                <User size={14} /> 關於我 / About Me
              </div>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-gray-900 mb-8 leading-tight">
                我是 A111182139 <br/>
                <span className="text-blue-600">國立高雄科技大學 航技系</span>
              </h2>
              <div className="space-y-6 text-gray-500 text-lg leading-relaxed text-justify">
                <p>
                  目前就讀於國立高雄科技大學航技系，航海科五專部四年級。對於課業我始終抱持認真態度對待，以獲得最好的成果。在學習的過程中，我熟練地掌握了例如：航海學、電子航海、羅經學等需要專業知識來完成的技能，我也了解如何處理航海上所需要的專業分工。
                </p>
                <p>
                  從證照課程、課堂所學以及老師所分享的事物中，讓我對於航海這件事產生了十分濃厚的興趣。我深知航海工作所需面對的高度職業素養以及抗壓性，因此遇到困難時我會想盡辦法處理，以獲得最好的成果而不是放棄。
                </p>
                <p>
                  我始終保持著學習的心態來面對未來的所有事物。未來，我希望依靠自己的專業知識，在熟悉的領域中創造屬於自己的價值；同時，我也希望能盡力回饋社會，創造正向的社會影響。
                </p>
              </div>
              
              {/* Language Skills from Image */}
              <div className="mt-12">
                <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                  <span className="bg-slate-600 text-white px-3 py-1 rounded text-lg">語言能力</span>
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pb-8 border-b border-gray-100 border-dashed">
                  {[
                    { lang: "英文", level: "普通" },
                    { lang: "日文", level: "略懂" },
                    { lang: "台語", level: "普通" },
                    { lang: "中文", level: "精通" }
                  ].map((l, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <span className="font-bold text-gray-700">{l.lang}</span>
                      <span className="bg-gray-200 text-gray-500 px-2 py-0.5 rounded text-xs font-medium">{l.level}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-8">
                <div className="p-6 bg-slate-50 rounded-2xl border border-gray-100">
                  <BookOpen className="text-blue-600 mb-4" size={28} />
                  <h4 className="font-bold text-gray-900 mb-2">航海專業</h4>
                  <p className="text-sm text-gray-500">熟練航海學、羅經學等專業科目，重視知識深度與實務應用。</p>
                </div>
                <div className="p-6 bg-slate-50 rounded-2xl border border-gray-100">
                  <Layers className="text-blue-600 mb-4" size={28} />
                  <h4 className="font-bold text-gray-900 mb-2">職業抗壓</h4>
                  <p className="text-sm text-gray-500">具備高度抗壓性與解決困難的韌性，面對挑戰不輕言放棄。</p>
                </div>
              </div>
            </motion.div>

            <motion.div {...SECTION_ANIMATION} transition={{ delay: 0.2 }} className="lg:sticky lg:top-32">
              <div className="bg-gray-900 text-white p-10 md:p-14 rounded-[40px] shadow-2xl relative overflow-hidden">
                <div className="relative z-10">
                  <h4 className="text-xs font-bold text-blue-400 uppercase tracking-[0.3em] mb-12">專業技能 / Nautical Skills</h4>
                  <div className="space-y-8">
                    {[
                      { name: "航海學 / Navigation", value: 90 },
                      { name: "電子航海 / Electronic Navigation", value: 85 },
                      { name: "羅經學 / Compass Correction", value: 88 },
                      { name: "抗壓性與處理能力 / Stress Management", value: 95 }
                    ].map((skill, index) => (
                      <div key={index} className="space-y-3">
                        <div className="flex justify-between text-sm">
                          <span className="font-medium text-gray-300">{skill.name}</span>
                          <span className="text-blue-400 font-mono">{skill.value}%</span>
                        </div>
                        <div className="h-1.5 w-full bg-gray-800 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.value}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, delay: 0.3 + index * 0.1 }}
                            className="h-full bg-blue-500 rounded-full"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                {/* Decorative background element */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Travel Planning Section - Narrative Style */}
      <section id="travel" className="py-24 px-6 bg-slate-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20">
            <motion.h2 {...SECTION_ANIMATION} className="text-4xl font-bold mb-4 tracking-tight">我的旅行敘事</motion.h2>
            <motion.p {...SECTION_ANIMATION} transition={{ delay: 0.1 }} className="text-gray-500">一段關於探索台南與高雄的兩日旅程紀錄。</motion.p>
          </div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gray-200 hidden md:block" />

            <div className="space-y-32">
              {itinerary.map((day, idx) => (
                <motion.div 
                  key={idx}
                  {...SECTION_ANIMATION}
                  className={`relative flex flex-col ${idx % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"} gap-12 items-center`}
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-1/2 top-0 -translate-x-1/2 w-4 h-4 rounded-full bg-blue-600 border-4 border-white shadow-sm z-10 hidden md:block" />
                  
                  <div className="flex-1 w-full">
                    <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                      <div className="flex items-center justify-between mb-8">
                        <h3 className="text-2xl font-bold">{day.day}: {day.title}</h3>
                        <span className="text-sm font-mono text-blue-600 bg-blue-50 px-3 py-1 rounded-full">{day.date}</span>
                      </div>
                      <div className="space-y-6">
                        {day.items.map((item, i) => (
                          <div key={i} className="flex gap-4 group">
                            <div className="text-xs font-bold text-gray-400 w-12 pt-1">{item.time}</div>
                            <div className="flex-1">
                              <div className="flex justify-between items-center mb-1">
                                <h4 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">{item.name}</h4>
                                <span className="text-[10px] text-gray-400">${item.price}</span>
                              </div>
                              <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex-1 w-full">
                    <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl transition-all duration-700">
                      <img 
                        src={idx === 0 ? "https://picsum.photos/seed/tainan-sicao/1000/750" : "https://picsum.photos/seed/kaohsiung-bay/1000/750"} 
                        alt="Travel narrative"
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Projects Grid -> AI & 3D Models */}
      <section id="projects" className="py-24 px-6 bg-white">
        <div className="max-w-6xl mx-auto text-center">
          <motion.div {...SECTION_ANIMATION} className="mb-16">
            <h2 className="text-4xl font-bold mb-4 tracking-tight">AI 圖片 與 3D 模型作品</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              此部分展示了透過 AI 輔助創作的視覺內容與 3D 模型實踐。
            </p>
          </motion.div>

          <motion.div 
            {...SECTION_ANIMATION}
            className="group relative max-w-4xl mx-auto bg-gray-50 rounded-3xl overflow-hidden border border-gray-100 shadow-xl"
          >
            <div className="aspect-video relative overflow-hidden">
              <img 
                src="https://picsum.photos/seed/ai3d/1200/600" 
                alt="AI 3D Project" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-12 left-12 text-left">
                <h3 className="text-3xl font-bold text-white mb-4">Tripo3D 模型展示</h3>
                <a 
                  href="https://studio.tripo3d.ai/3d-model/608c9c9d-5a4d-435f-933c-9cd27e0494e5?invite_code=03ER8L" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="px-8 py-4 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-500 transition-all inline-flex items-center gap-3"
                >
                  在 Tripo3D 查看完整模型 <ExternalLink size={20} />
                </a>
              </div>
            </div>
          </motion.div>

          {/* AI Gallery */}
          <div className="grid md:grid-cols-3 gap-8 mt-12">
            {[1, 2, 3].map((i) => (
              <motion.div 
                key={i}
                {...SECTION_ANIMATION}
                transition={{ delay: i * 0.1 }}
                className="aspect-square rounded-2xl overflow-hidden border border-gray-100 shadow-sm grayscale hover:grayscale-0 transition-all duration-500"
              >
                <img 
                  src={`https://picsum.photos/seed/aipic${i}/800/800`} 
                  alt={`AI Gallery ${i}`} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Videos Section */}
      <section id="videos" className="py-24 px-6 border-y border-gray-100 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <motion.h2 
              {...SECTION_ANIMATION}
              className="text-3xl font-bold mb-4"
            >
              專案影片紀錄
            </motion.h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <motion.div 
              {...SECTION_ANIMATION}
              className="group bg-slate-50 p-4 rounded-2xl border border-gray-100 hover:border-blue-200 transition-all"
            >
              <div className="aspect-video w-full rounded-xl overflow-hidden mb-6 bg-black shadow-lg">
                <iframe
                  className="w-full h-full"
                  src="https://www.youtube.com/embed/zIs3oXVtlxg"
                  title="YouTube video player 1"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                ></iframe>
              </div>
              <h3 className="text-lg font-bold mb-2 flex items-center justify-between px-2">
                <span>精選作品影片 01</span>
                <Youtube size={18} className="text-red-500" />
              </h3>
            </motion.div>

            <motion.div 
              {...SECTION_ANIMATION}
              transition={{ delay: 0.2 }}
              className="group bg-slate-50 p-4 rounded-2xl border border-gray-100 hover:border-blue-200 transition-all"
            >
              <div className="aspect-video w-full rounded-xl overflow-hidden mb-6 bg-black shadow-lg">
                <iframe
                  className="w-full h-full"
                  src="https://www.youtube.com/embed/c5qUZWWljK4"
                  title="YouTube video player 2"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                ></iframe>
              </div>
              <h3 className="text-lg font-bold mb-2 flex items-center justify-between px-2">
                <span>精選作品影片 02</span>
                <Youtube size={18} className="text-red-500" />
              </h3>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="py-24 px-6 bg-gray-950 text-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-start">
            <div>
              <h2 className="text-4xl font-bold tracking-tighter mb-8 leading-tight">
                對我的作品有興趣嗎？<br/>
                <span className="text-blue-400">隨時保持聯繫。</span>
              </h2>
              <div className="space-y-6">
                <a href="mailto:a111182139@nkust.edu.tw" className="flex items-center gap-4 text-gray-400 hover:text-white transition-colors group">
                  <div className="w-12 h-12 rounded-xl bg-gray-900 flex items-center justify-center group-hover:bg-blue-600 transition-colors">
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest font-bold opacity-50">電子信箱</p>
                    <p className="text-lg">a111182139@nkust.edu.tw</p>
                  </div>
                </a>
              </div>
            </div>
            <div className="h-full flex flex-col justify-between">
              <div className="flex gap-4">
                <a href="#" className="w-12 h-12 rounded-full border border-gray-800 flex items-center justify-center hover:bg-white hover:text-black transition-all">
                  <Youtube size={20} />
                </a>
              </div>
              <div className="pt-16 mt-20 md:mt-0 border-t border-gray-900 flex flex-col md:flex-row justify-between gap-4 text-sm text-gray-500">
                <p>© 2024 A111182139. 版權所有。</p>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
