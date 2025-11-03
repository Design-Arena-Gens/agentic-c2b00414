'use client';

import { useState } from 'react';

export default function Home() {
  const [verseOfDay] = useState({
    reference: "Псалом 23:1",
    text: "Господь — Пастырь мой; я ни в чем не буду нуждаться.",
  });

  const books = [
    { name: "Бытие", testament: "Ветхий Завет", chapters: 50 },
    { name: "Исход", testament: "Ветхий Завет", chapters: 40 },
    { name: "Левит", testament: "Ветхий Завет", chapters: 27 },
    { name: "Числа", testament: "Ветхий Завет", chapters: 36 },
    { name: "Второзаконие", testament: "Ветхий Завет", chapters: 34 },
    { name: "Псалтирь", testament: "Ветхий Завет", chapters: 150 },
    { name: "Притчи", testament: "Ветхий Завет", chapters: 31 },
    { name: "Матфея", testament: "Новый Завет", chapters: 28 },
    { name: "Марка", testament: "Новый Завет", chapters: 16 },
    { name: "Луки", testament: "Новый Завет", chapters: 24 },
    { name: "Иоанна", testament: "Новый Завет", chapters: 21 },
    { name: "Деяния", testament: "Новый Завет", chapters: 28 },
    { name: "Римлянам", testament: "Новый Завет", chapters: 16 },
  ];

  return (
    <main className="pt-24 pb-16 px-4 max-w-7xl mx-auto">
      {/* Hero Section - Verse of the Day */}
      <section className="mb-20 fade-in">
        <div className="relative bg-gradient-to-br from-white/80 to-parchment-100/60 backdrop-blur-sm rounded-3xl p-12 md:p-16 shadow-warm-lg border border-gold-300/20 overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-gold-300/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-gold-400/10 rounded-full blur-3xl"></div>

          <div className="relative z-10 text-center">
            <div className="inline-block mb-6">
              <span className="text-6xl glow-icon">✨</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-crimson font-semibold text-gold-600 mb-6">
              Стих дня
            </h2>
            <blockquote className="text-2xl md:text-4xl font-crimson leading-relaxed text-gray-700 mb-6 italic">
              "{verseOfDay.text}"
            </blockquote>
            <cite className="text-lg md:text-xl text-gold-500 not-italic font-semibold">
              — {verseOfDay.reference}
            </cite>
          </div>
        </div>
      </section>

      {/* Welcome Section */}
      <section className="mb-16 text-center fade-in">
        <h1 className="text-4xl md:text-6xl font-crimson font-bold text-gray-800 mb-6">
          Добро пожаловать в
          <span className="block text-gold-500 mt-2">священное пространство</span>
        </h1>
        <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Откройте для себя вечную мудрость Священного Писания в атмосфере света и покоя
        </p>
      </section>

      {/* Books Grid */}
      <section className="fade-in">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl md:text-4xl font-crimson font-bold text-gray-800">
            Книги Библии
          </h2>
          <span className="text-5xl">📖</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {books.map((book, index) => (
            <div
              key={index}
              className="group relative bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-warm hover:shadow-warm-lg transition-all duration-300 border border-gold-200/30 hover:border-gold-400/50 cursor-pointer hover:-translate-y-1"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-gold-300/5 rounded-full blur-2xl group-hover:bg-gold-400/10 transition-colors"></div>

              <div className="relative">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-2xl font-crimson font-semibold text-gray-800 group-hover:text-gold-600 transition-colors">
                    {book.name}
                  </h3>
                  <span className="text-2xl opacity-0 group-hover:opacity-100 transition-opacity">
                    ✨
                  </span>
                </div>

                <p className="text-sm text-gold-600 mb-2 font-medium">
                  {book.testament}
                </p>

                <p className="text-gray-600">
                  {book.chapters} {book.chapters === 1 ? 'глава' : book.chapters < 5 ? 'главы' : 'глав'}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Feature Cards */}
      <section className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 fade-in">
        <div className="bg-gradient-to-br from-white/80 to-parchment-50/60 backdrop-blur-sm rounded-2xl p-8 shadow-warm text-center border border-gold-200/30">
          <div className="text-5xl mb-4">🕊️</div>
          <h3 className="text-2xl font-crimson font-semibold text-gray-800 mb-3">
            Мир и покой
          </h3>
          <p className="text-gray-600 leading-relaxed">
            Погрузитесь в атмосферу спокойствия и созерцания
          </p>
        </div>

        <div className="bg-gradient-to-br from-white/80 to-parchment-50/60 backdrop-blur-sm rounded-2xl p-8 shadow-warm text-center border border-gold-200/30">
          <div className="text-5xl mb-4">💡</div>
          <h3 className="text-2xl font-crimson font-semibold text-gray-800 mb-3">
            Вечная мудрость
          </h3>
          <p className="text-gray-600 leading-relaxed">
            Откройте истины, которые освещают путь поколений
          </p>
        </div>

        <div className="bg-gradient-to-br from-white/80 to-parchment-50/60 backdrop-blur-sm rounded-2xl p-8 shadow-warm text-center border border-gold-200/30">
          <div className="text-5xl mb-4">📜</div>
          <h3 className="text-2xl font-crimson font-semibold text-gray-800 mb-3">
            Живое слово
          </h3>
          <p className="text-gray-600 leading-relaxed">
            Священное писание, наполненное светом и жизнью
          </p>
        </div>
      </section>
    </main>
  );
}
