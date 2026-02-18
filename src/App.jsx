import React, { useState, useEffect } from 'react';
import {
  Camera,
  Zap,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Star,
  Clock,
  Layers,
  ChevronDown,
  MessageCircle,
  Smartphone,
  RefreshCw
} from 'lucide-react';

const App = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeAccordion, setActiveAccordion] = useState(null);

  const botLink = "https://t.me/Gptchat_nano_bot?start=ref6041417498";

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const styles = [
    {
      title: "Роскошный Lifestyle",
      desc: "Ваши фото в премиальных локациях.",
      img: "photo_2026-02-18 16.08.13.jpg",
      icon: <Star className="text-yellow-400" />
    },
    {
      title: "Эмоции и Семья",
      desc: "Трогательные моменты с близкими.",
      img: "photo_2026-02-18 16.08.11.jpg",
      icon: <Sparkles className="text-pink-400" />
    },
    {
      title: "Путешествия",
      desc: "Окажитесь в любой точке мира.",
      img: "photo_2026-02-18 16.01.09.jpeg",
      icon: <Clock className="text-purple-400" />
    }
  ];

  const steps = [
    { title: "Загрузите селфи", desc: "Отправьте боту 5-10 своих обычных фото из галереи" },
    { title: "Выберите стиль", desc: "Сотни пресетов: от Love Story до Fashion съемки" },
    { title: "Получите шедевр", desc: "Через 2 минуты ваши профессиональные фото готовы" }
  ];

  const faqs = [
    { q: "Нужны ли профессиональные фото для загрузки?", a: "Нет! Подойдут обычные селфи с телефона. Главное, чтобы было хорошо видно лицо. Нейросеть сделает всё остальное." },
    { q: "Это безопасно?", a: "Ваши исходные фотографии удаляются сразу после обучения нейросети. Мы не храним личные данные." },
    { q: "Сколько это стоит?", a: "Первая генерация часто доступна бесплатно или по минимальной цене. Подробности в боте." }
  ];

  return (
    <div className="min-h-screen bg-[#050508] text-white font-sans selection:bg-purple-500/30">
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-black/80 backdrop-blur-md py-3 border-b border-white/10' : 'bg-transparent py-5'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-2 font-extrabold text-xl tracking-tighter">
            <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
              <Camera size={18} />
            </div>
            <span>NEURO<span className="text-purple-500">PHOTO</span></span>
          </div>
          <a href={botLink} className="hidden md:block bg-white/10 hover:bg-white/20 px-5 py-2 rounded-full text-sm font-semibold transition-all">
            Открыть бота
          </a>
        </div>
      </nav>

      <section className="relative pt-28 pb-12 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-purple-600/20 blur-[120px] rounded-full -z-10"></div>

        <div className="container mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-6xl font-black mb-4 tracking-tight leading-[1.1]">
            Ваша идеальная <br />
            <span className="bg-gradient-to-r from-purple-400 via-pink-500 to-red-400 bg-clip-text text-transparent">
              Нейрофотосессия
            </span>
          </h1>

          <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
            Превращаем обычные селфи в профессиональные снимки. Без фотографа и студии — прямо в Telegram.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <a href={botLink} className="bg-gradient-to-r from-purple-600 to-pink-600 px-8 py-4 rounded-full font-bold text-lg flex items-center gap-3 hover:scale-105 transition-transform shadow-lg shadow-purple-500/30">
              Попробовать бесплатно
              <ArrowRight size={20} />
            </a>
          </div>

          <div className="flex flex-col gap-8 max-w-5xl mx-auto">
            <div className="bg-white/[0.03] border border-white/10 rounded-3xl p-6 md:p-8 backdrop-blur-sm">
              <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12">
                <div className="relative group shrink-0">
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-black/60 backdrop-blur px-3 py-1 rounded-full text-xs font-bold border border-white/10 z-10 text-gray-300">
                    Обычное селфи
                  </div>
                  <div className="w-48 h-64 md:w-56 md:h-72 rounded-2xl overflow-hidden border-2 border-white/10 shadow-xl relative">
                    <img src="photo_2026-02-18 16.03.12.jpeg" alt="До: селфи" className="w-full h-full object-cover" />
                  </div>
                </div>

                <div className="flex flex-col items-center gap-2 text-purple-400 shrink-0">
                  <div className="p-2 bg-purple-500/10 rounded-full">
                    <RefreshCw size={24} className={scrolled ? "animate-spin-slow" : ""} />
                  </div>
                  <div className="h-px w-16 bg-gradient-to-r from-transparent via-purple-500 to-transparent"></div>
                </div>

                <div className="relative group shrink-0">
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-purple-600 to-pink-600 px-3 py-1 rounded-full text-xs font-bold shadow-lg z-10 text-white">
                    Результат AI
                  </div>
                  <div className="w-48 h-64 md:w-56 md:h-72 rounded-2xl overflow-hidden border-2 border-purple-500/50 shadow-[0_0_30px_rgba(168,85,247,0.3)] relative">
                    <img src="photo_2026-02-18 16.01.09.jpeg" alt="После: Париж" className="w-full h-full object-cover" />
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
               <div className="relative h-48 rounded-2xl overflow-hidden border border-white/10 group">
                  <img src="photo_2026-02-18 16.08.13.jpg" alt="Авто" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-4">
                    <span className="text-sm font-bold">Роскошь</span>
                  </div>
               </div>
               <div className="relative h-48 rounded-2xl overflow-hidden border border-white/10 group">
                  <img src="photo_2026-02-18 16.08.12.jpg" alt="Пара" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-4">
                    <span className="text-sm font-bold">Love Story</span>
                  </div>
               </div>
               <div className="relative h-48 rounded-2xl overflow-hidden border border-white/10 group">
                  <img src="photo_2026-02-18 16.08.09.jpg" alt="Ребенок" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-4">
                    <span className="text-sm font-bold">Дети</span>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white/[0.02] border-y border-white/5 py-10 mt-8">
        <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex items-center gap-4 justify-center md:justify-start">
            <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-500">
              <Zap size={24} />
            </div>
            <div>
              <h4 className="font-bold">Мгновенно</h4>
              <p className="text-sm text-gray-500">Генерация за 2 минуты</p>
            </div>
          </div>
          <div className="flex items-center gap-4 justify-center">
            <div className="w-12 h-12 rounded-xl bg-pink-500/10 flex items-center justify-center text-pink-500">
              <Layers size={24} />
            </div>
            <div>
              <h4 className="font-bold">100+ Стилей</h4>
              <p className="text-sm text-gray-500">От бизнеса до фэнтези</p>
            </div>
          </div>
          <div className="flex items-center gap-4 justify-center md:justify-end">
            <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-500">
              <ShieldCheck size={24} />
            </div>
            <div>
              <h4 className="font-bold">HD Качество</h4>
              <p className="text-sm text-gray-500">Студийная детализация</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-b from-transparent to-purple-900/10">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row gap-16 items-center">
            <div className="md:w-1/2">
              <h2 className="text-4xl font-bold mb-8 leading-tight">Три шага к идеальному <br /> снимку</h2>
              <div className="space-y-8">
                {steps.map((step, idx) => (
                  <div key={idx} className="flex gap-6">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-purple-600 flex items-center justify-center font-bold">
                      {idx + 1}
                    </div>
                    <div>
                      <h4 className="text-lg font-bold mb-1">{step.title}</h4>
                      <p className="text-gray-400">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <a href={botLink} className="inline-flex items-center gap-2 mt-12 text-purple-400 font-bold hover:text-purple-300 transition-colors">
                Попробовать сейчас <ArrowRight size={20} />
              </a>
            </div>
            <div className="md:w-1/2 relative">
              <div className="relative z-10 p-8 rounded-[40px] bg-white/[0.02] border border-white/10 backdrop-blur-sm">
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gray-800"></div>
                    <div>
                      <div className="h-2 w-20 bg-gray-700 rounded-full mb-2"></div>
                      <div className="h-1.5 w-12 bg-gray-800 rounded-full"></div>
                    </div>
                  </div>
                  <Smartphone size={24} className="text-gray-600" />
                </div>
                <div className="space-y-4">
                  <div className="bg-purple-600/20 p-4 rounded-2xl rounded-tl-none border border-purple-500/20 w-3/4">
                    <p className="text-sm">Привет! Я готов сделать твою фотосессию. Загрузи несколько селфи 📸</p>
                  </div>
                  <div className="bg-white/5 p-4 rounded-2xl rounded-tr-none border border-white/5 w-3/4 ml-auto">
                    <div className="grid grid-cols-2 gap-2">
                      <div className="h-16 bg-white/10 rounded-lg overflow-hidden">
                        <img src="photo_2026-02-18 16.03.12.jpeg" className="w-full h-full object-cover opacity-70" alt="upload" />
                      </div>
                      <div className="h-16 bg-white/10 rounded-lg overflow-hidden">
                        <img src="photo_2026-02-18 16.03.12.jpeg" className="w-full h-full object-cover opacity-70 scale-110" alt="upload" />
                      </div>
                    </div>
                  </div>
                  <div className="bg-purple-600/20 p-4 rounded-2xl rounded-tl-none border border-purple-500/20 w-3/4">
                    <div className="flex items-center gap-2 mb-2 text-xs text-purple-400 font-bold italic">
                      <Sparkles size={12} /> Готово!
                    </div>
                    <div className="h-40 rounded-xl overflow-hidden border border-white/10">
                        <img src="photo_2026-02-18 16.08.13.jpg" className="w-full h-full object-cover" alt="result" />
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-purple-600/10 blur-[80px] -z-10"></div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight">Больше стилей</h2>
          <p className="text-gray-500 max-w-xl mx-auto">Выбирайте из сотен вариантов</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="h-64 rounded-2xl bg-gray-900 overflow-hidden group relative col-span-2 md:col-span-1">
              <img src="photo_2026-02-18 16.02.18.jpeg" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Love" />
              <div className="absolute bottom-4 left-4 font-bold text-sm">Свидание</div>
            </div>
            <div className="h-64 rounded-2xl bg-gray-900 overflow-hidden group relative md:col-span-2">
              <img src="photo_2026-02-18 16.08.08.jpg" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="Розы" />
               <div className="absolute bottom-4 left-4 font-bold text-sm">Миллион роз</div>
            </div>
            <div className="h-64 rounded-2xl bg-gray-900 overflow-hidden group relative">
              <img src="photo_2026-02-18 16.08.04.jpg" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Ресторан" />
               <div className="absolute bottom-4 left-4 font-bold text-sm">Ужин</div>
            </div>
        </div>
      </section>

      <section className="py-20 container mx-auto px-6 max-w-3xl">
        <h2 className="text-3xl font-bold mb-12 text-center">Остались вопросы?</h2>
        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div key={idx} className="border border-white/10 rounded-2xl overflow-hidden">
              <button
                onClick={() => setActiveAccordion(activeAccordion === idx ? null : idx)}
                className="w-full p-6 text-left flex justify-between items-center hover:bg-white/[0.02] transition-colors"
              >
                <span className="font-bold">{faq.q}</span>
                <ChevronDown className={`transition-transform ${activeAccordion === idx ? 'rotate-180' : ''}`} />
              </button>
              {activeAccordion === idx && (
                <div className="p-6 pt-0 text-gray-400 text-sm border-t border-white/5 bg-white/[0.01]">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="container mx-auto max-w-5xl bg-gradient-to-br from-purple-600 to-pink-700 rounded-[48px] p-12 text-center relative overflow-hidden shadow-2xl shadow-purple-500/20">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl font-black mb-6">Готовы увидеть себя <br /> по-новому?</h2>
            <p className="text-white/80 mb-10 max-w-xl mx-auto text-lg">Присоединяйтесь к тысячам довольных пользователей.</p>
            <a href={botLink} className="inline-flex items-center gap-3 bg-white text-black px-10 py-5 rounded-full font-black text-xl hover:bg-gray-100 transition-all hover:scale-105 active:scale-95 shadow-xl">
              Запустить бота
              <MessageCircle size={24} />
            </a>
          </div>
        </div>
      </section>

      <footer className="py-12 border-t border-white/5 bg-black">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2 font-black text-xl">
            <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center">
              <Camera size={18} />
            </div>
            <span>NEURO<span className="text-purple-500">PHOTO</span></span>
          </div>

          <div className="flex gap-8 text-sm text-gray-500 font-medium">
            <a href="#" className="hover:text-white transition-colors">Политика конфиденциальности</a>
            <a href="#" className="hover:text-white transition-colors">Условия использования</a>
          </div>

          <div className="text-xs text-gray-600">
            © 2024 Все права защищены.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
