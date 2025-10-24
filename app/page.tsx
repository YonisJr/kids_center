"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Phone, MapPin, Clock, Users } from "lucide-react"
import { LoadingScreen } from "@/components/loading-screen"

export default function KidsCenterWebsite() {
  const [activeTab, setActiveTab] = useState("info")
  const [isLoading, setIsLoading] = useState(true)
  const [animateElements, setAnimateElements] = useState(false)

  useEffect(() => {
    // Запускаем анимации после загрузки
    if (!isLoading) {
      setTimeout(() => setAnimateElements(true), 100)
    }
  }, [isLoading])

  if (isLoading) {
    return <LoadingScreen onLoadingComplete={() => setIsLoading(false)} />
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-blue-50 to-purple-50 relative overflow-hidden">
      {/* Декоративные элементы */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Облака */}
        <div className="absolute top-10 left-10 w-20 h-12 bg-white/30 rounded-full blur-sm animate-float"></div>
        <div className="absolute top-20 left-16 w-16 h-8 bg-white/20 rounded-full blur-sm animate-float-delayed"></div>
        <div className="absolute top-32 right-20 w-24 h-14 bg-white/25 rounded-full blur-sm animate-float"></div>
        <div className="absolute top-40 right-32 w-18 h-10 bg-white/20 rounded-full blur-sm animate-float-delayed"></div>
        <div className="absolute bottom-40 left-20 w-22 h-12 bg-white/30 rounded-full blur-sm animate-float"></div>
        <div className="absolute bottom-60 right-10 w-20 h-10 bg-white/25 rounded-full blur-sm animate-float-delayed"></div>

        {/* Цветочки */}
        <div className="absolute top-16 right-16 w-8 h-8 bg-pink-300/40 rounded-full animate-pulse"></div>
        <div className="absolute top-12 right-20 w-4 h-4 bg-pink-400/50 rounded-full animate-pulse"></div>
        <div className="absolute top-80 left-32 w-6 h-6 bg-purple-300/40 rounded-full animate-pulse"></div>
        <div className="absolute top-76 left-36 w-3 h-3 bg-purple-400/50 rounded-full animate-pulse"></div>
        <div className="absolute bottom-32 right-40 w-7 h-7 bg-yellow-300/40 rounded-full animate-pulse"></div>
        <div className="absolute bottom-28 right-44 w-4 h-4 bg-yellow-400/50 rounded-full animate-pulse"></div>
        <div className="absolute bottom-80 left-40 w-5 h-5 bg-blue-300/40 rounded-full animate-pulse"></div>
        <div className="absolute bottom-76 left-44 w-3 h-3 bg-blue-400/50 rounded-full animate-pulse"></div>
      </div>

      <div className="relative z-10">
        {/* Заголовок с логотипом */}
        <header
          className={`text-center py-8 px-4 transition-all duration-1000 ${animateElements ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
        >
          <div className="flex flex-col items-center space-y-4">
            <img src="/logo.png" alt="Академия Детства" className="w-20 h-20 md:w-24 md:h-24 animate-bounce-gentle" />
            <h1 className="text-4xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500">
              Академия Детства
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Место, где дети чувствуют себя как дома, растут, развиваются и заводят друзей
            </p>
          </div>
        </header>

        {/* Навигация */}
        <nav
          className={`flex justify-center mb-8 px-4 transition-all duration-1000 delay-300 ${animateElements ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
        >
          <div className="bg-white/80 backdrop-blur-sm rounded-full p-2 shadow-lg overflow-x-auto whitespace-nowrap">
            <div className="flex space-x-2">
              <Button
                variant={activeTab === "info" ? "default" : "ghost"}
                onClick={() => setActiveTab("info")}
                className="rounded-full px-6 transition-all duration-300 hover:scale-105"
              >
                О клубе
              </Button>
              <Button
                variant={activeTab === "pricing" ? "default" : "ghost"}
                onClick={() => setActiveTab("pricing")}
                className="rounded-full px-6 transition-all duration-300 hover:scale-105"
              >
                Прайс-лист
              </Button>
              <Button
                variant={activeTab === "schedule" ? "default" : "ghost"}
                onClick={() => setActiveTab("schedule")}
                className="rounded-full px-6 transition-all duration-300 hover:scale-105"
              >
                Расписание
              </Button>
            </div>
          </div>
        </nav>

        {/* Контент */}
        <main
          className={`container mx-auto px-4 pb-8 transition-all duration-1000 delay-500 ${animateElements ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
        >
          {activeTab === "info" && <InfoSection />}
          {activeTab === "pricing" && <PricingSection />}
          {activeTab === "schedule" && <ScheduleSection />}
        </main>

        {/* Контакты */}
        <footer
          className={`bg-white/80 backdrop-blur-sm mt-12 py-8 transition-all duration-1000 delay-700 ${animateElements ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
        >
          <div className="container mx-auto px-4 text-center">
            <div className="flex flex-col md:flex-row justify-center items-center space-y-4 md:space-y-0 md:space-x-8">
              <div className="flex items-center space-x-2 hover:scale-105 transition-transform duration-300">
                <MapPin className="h-5 w-5 text-pink-500" />
                <span>ул. Магистральная, д. 60 А</span>
              </div>
              <div className="flex items-center space-x-2 hover:scale-105 transition-transform duration-300">
                <Phone className="h-5 w-5 text-purple-500" />
                <a href="tel:+79262678082" className="hover:underline">
                  <span>+7 (926) 267-80-82 Марина</span>
                </a>
              </div>
            </div>

            {/* Подпись разработчика */}
            <div className="mt-6 pt-4 border-t border-gray-200/50">
              <p className="text-xs text-gray-400/70 hover:text-gray-500/90 transition-colors duration-300">
                Yonis's Systems
              </p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  )
}

function InfoSection() {
  return (
    <div className="space-y-8">
      {/* Время работы - отдельный блок */}
      <div className="text-center">
        <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-pink-100 to-purple-100 px-6 py-3 rounded-full shadow-lg">
          <Clock className="h-5 w-5 text-pink-500" />
          <span className="text-lg font-semibold text-purple-700">Время работы: 9:00 - 13:00</span>
        </div>
        <div className="mt-4">
          <Badge variant="secondary" className="text-green-700 bg-green-100 animate-pulse text-base px-4 py-2">
            Первое посещение - бесплатно!
          </Badge>
        </div>
      </div>

      <Card className="bg-white/80 backdrop-blur-sm shadow-xl border-0 hover:shadow-2xl transition-all duration-500 hover:scale-[1.02]">
        <CardHeader>
          <CardTitle className="text-2xl text-center text-purple-700 flex items-center justify-center space-x-2">
            <Users className="h-6 w-6" />
            <span>Академия Детства</span>
          </CardTitle>
          <CardDescription className="text-center">Система абонементов • Полный день развития</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="p-4 bg-gradient-to-r from-blue-100 to-green-100 rounded-lg hover:scale-105 transition-transform duration-300">
                <h4 className="font-semibold text-blue-700 mb-2">🌸 Развитие речи</h4>
                <p className="text-sm">Формирование словарного запаса, развитие связной речи, подготовка к чтению</p>
              </div>
              <div className="p-4 bg-gradient-to-r from-green-100 to-emerald-100 rounded-lg hover:scale-105 transition-transform duration-300">
                <h4 className="font-semibold text-green-700 mb-2">🌸 ФЭМП</h4>
                <p className="text-sm">Формирование элементарных математических представлений, логическое мышление</p>
              </div>
              <div className="p-4 bg-gradient-to-r from-pink-100 to-purple-100 rounded-lg hover:scale-105 transition-transform duration-300">
                <h4 className="font-semibold text-pink-700 mb-2">🌸 Творчество</h4>
                <p className="text-sm">Рисование, лепка, аппликация, конструирование - развитие креативности</p>
              </div>
            </div>
            <div className="space-y-4">
              <div className="p-4 bg-gradient-to-r from-purple-100 to-violet-100 rounded-lg hover:scale-105 transition-transform duration-300">
                <h4 className="font-semibold text-purple-700 mb-2">🌸 Логоритмика</h4>
                <p className="text-sm">Развитие речи через движение, музыку и ритм</p>
              </div>
              <div className="p-4 bg-gradient-to-r from-orange-100 to-amber-100 rounded-lg hover:scale-105 transition-transform duration-300">
                <h4 className="font-semibold text-orange-700 mb-2">🌸 Окружающий мир</h4>
                <p className="text-sm">Знакомство с природой, социумом, основы экологического воспитания</p>
              </div>
              <div className="p-4 bg-gradient-to-r from-cyan-100 to-blue-100 rounded-lg hover:scale-105 transition-transform duration-300">
                <h4 className="font-semibold text-cyan-700 mb-2">🌸 Дополнительно</h4>
                <p className="text-sm">Игры, чтение литературы, перекус с учетом индивидуальных особенностей</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-white/80 backdrop-blur-sm shadow-xl border-0 hover:shadow-2xl transition-all duration-500 hover:scale-[1.02]">
        <CardHeader>
          <CardTitle className="text-2xl text-center text-blue-700">Академия Дошкольника</CardTitle>
          <CardDescription className="text-center">Начало работы в октябре • 2 раза в неделю</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="p-4 bg-gradient-to-r from-pink-100 to-purple-100 rounded-lg hover:scale-105 transition-transform duration-300">
                <h4 className="font-semibold text-pink-700 mb-2">🌸 Обучение чтению</h4>
                <p className="text-sm">Беглое чтение, грамотность, выразительное чтение, декламация стихов</p>
              </div>
              <div className="p-4 bg-gradient-to-r from-blue-100 to-green-100 rounded-lg hover:scale-105 transition-transform duration-300">
                <h4 className="font-semibold text-blue-700 mb-2">🌸 Письмо</h4>
                <p className="text-sm">Подготовка руки к письму, графомоторные навыки, основы красивого почерка</p>
              </div>
            </div>
            <div className="space-y-4">
              <div className="p-4 bg-gradient-to-r from-yellow-100 to-orange-100 rounded-lg hover:scale-105 transition-transform duration-300">
                <h4 className="font-semibold text-yellow-700 mb-2">🌸 Математика</h4>
                <p className="text-sm">Быстрый счет, логические задачи, основы геометрии</p>
              </div>
              <div className="p-4 bg-gradient-to-r from-green-100 to-blue-100 rounded-lg hover:scale-105 transition-transform duration-300">
                <h4 className="font-semibold text-green-700 mb-2">🌸 Психологическая готовность</h4>
                <p className="text-sm">Мотивация к обучению, работа в команде, лидерские качества</p>
              </div>
            </div>
          </div>
          <div className="mt-6 text-center">
            <Badge variant="outline" className="text-purple-700 border-purple-300">
              Группы до 8 человек или индивидуально
            </Badge>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function PricingSection() {
  return (
    <div className="space-y-8">
      <Card className="bg-white/80 backdrop-blur-sm shadow-xl border-0 hover:shadow-2xl transition-all duration-500">
        <CardHeader>
          <CardTitle className="text-2xl text-center text-purple-700">Академия Детства</CardTitle>
          <CardDescription className="text-center">Один день - 4 часа</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center p-6 bg-gradient-to-br from-pink-50 to-purple-50 rounded-xl hover:scale-105 transition-transform duration-300">
              <h3 className="text-xl font-bold text-purple-700 mb-2">1 день</h3>
              <p className="text-3xl font-bold text-pink-600">1000₽</p>
              <p className="text-sm text-gray-600 mt-2">Каждый доп. час - 300₽</p>
            </div>

            <div className="text-center p-6 bg-gradient-to-br from-green-50 to-blue-50 rounded-xl border-2 border-green-300 hover:scale-105 transition-transform duration-300">
              <Badge className="mb-2 bg-green-500 animate-pulse">СКИДКА 10%</Badge>
              <h3 className="text-xl font-bold text-blue-700 mb-2">10 дней</h3>
              <p className="text-lg line-through text-gray-400">10000₽</p>
              <p className="text-3xl font-bold text-green-600">9000₽</p>
              <p className="text-sm text-gray-600 mt-2">Можно ходить не каждый день в течение месяца</p>
            </div>

            <div className="text-center p-6 bg-gradient-to-br from-yellow-50 to-orange-50 rounded-xl border-2 border-orange-300 hover:scale-105 transition-transform duration-300">
              <Badge className="mb-2 bg-orange-500 animate-pulse">СКИДКА 20%</Badge>
              <h3 className="text-xl font-bold text-orange-700 mb-2">20 дней</h3>
              <p className="text-lg line-through text-gray-400">20000₽</p>
              <p className="text-3xl font-bold text-orange-600">16000₽</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-white/80 backdrop-blur-sm shadow-xl border-0 hover:shadow-2xl transition-all duration-500">
        <CardHeader>
          <CardTitle className="text-2xl text-center text-blue-700">Академия Дошкольника</CardTitle>
          <CardDescription className="text-center">Одно занятие - 1,5 часа</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl hover:scale-105 transition-transform duration-300">
              <h3 className="text-xl font-bold text-blue-700 mb-2">Индивидуально</h3>
              <p className="text-3xl font-bold text-blue-600">1200₽</p>
              <p className="text-sm text-gray-600 mt-2">1 занятие</p>
            </div>

            <div className="text-center p-6 bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl hover:scale-105 transition-transform duration-300">
              <h3 className="text-xl font-bold text-purple-700 mb-2">Групповое</h3>
              <p className="text-3xl font-bold text-purple-600">1000₽</p>
              <p className="text-sm text-gray-600 mt-2">1 занятие</p>
            </div>

            <div className="text-center p-6 bg-gradient-to-br from-green-50 to-blue-50 rounded-xl border-2 border-green-300 hover:scale-105 transition-transform duration-300">
              <Badge className="mb-2 bg-green-500 animate-pulse">СКИДКА 20%</Badge>
              <h3 className="text-xl font-bold text-green-700 mb-2">8 занятий</h3>
              <p className="text-lg line-through text-gray-400">8000₽</p>
              <p className="text-3xl font-bold text-green-600">6400₽</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-r from-yellow-50 to-orange-50 border-2 border-yellow-300 hover:shadow-xl transition-all duration-500">
        <CardContent className="p-6">
          <div className="text-center">
            <h3 className="text-lg font-semibold text-orange-700 mb-2">Важная информация</h3>
            <p className="text-sm text-gray-700">
              При отсутствии ребенка по уважительной причине (при предоставлении подтверждающего документа) производится
              возврат 70% от уплаченной суммы.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function ScheduleSection() {
  const schedule = [
    {
      day: "Понедельник",
      activities: [
        "Утренняя гимнастика",
        "Развитие речи",
        "ФЭМП",
        "Творчество (рисование)",
        "Перекус",
        "Игры",
        "Чтение худ. литературы",
      ],
      color: "from-pink-100 to-purple-100",
    },
    {
      day: "Вторник",
      activities: [
        "Утренняя гимнастика",
        "ФЭМП",
        "Развитие речи",
        "Творчество (конструирование)",
        "Перекус",
        "Игры",
        "Чтение худ. литературы",
      ],
      color: "from-blue-100 to-cyan-100",
    },
    {
      day: "Среда",
      activities: [
        "Утренняя гимнастика",
        "Развитие речи",
        "ФЭМП",
        "Логоритмика",
        "Перекус",
        "Игры",
        "Чтение худ. литературы",
      ],
      color: "from-green-100 to-emerald-100",
    },
    {
      day: "Четверг",
      activities: [
        "Утренняя гимнастика",
        "Развитие речи",
        "ФЭМП",
        "Окружающий мир",
        "Перекус",
        "Игры",
        "Чтение худ. литературы",
      ],
      color: "from-orange-100 to-amber-100",
    },
    {
      day: "Пятница",
      activities: [
        "Утренняя гимнастика",
        "Логоритмика",
        "Творчество (лепка/аппликация)",
        "Музыка",
        "Перекус",
        "Игры",
        "Чтение худ. литературы",
      ],
      color: "from-purple-100 to-violet-100",
    },
  ]

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-purple-700 mb-2">Расписание занятий</h2>
        <p className="text-gray-600">Время работы: 9:00 - 13:00</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
        {schedule.map((day, index) => (
          <Card
            key={index}
            className="bg-white/80 backdrop-blur-sm shadow-xl border-0 hover:shadow-2xl hover:scale-105 transition-all duration-500"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <CardHeader>
              <CardTitle className={`text-lg text-center p-4 rounded-lg bg-gradient-to-r ${day.color}`}>
                {day.day}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {day.activities.map((activity, actIndex) => (
                  <li
                    key={actIndex}
                    className="flex items-center space-x-3 hover:translate-x-2 transition-transform duration-300"
                    style={{ animationDelay: `${index * 100 + actIndex * 50}ms` }}
                  >
                    <div className="w-2 h-2 bg-purple-400 rounded-full flex-shrink-0"></div>
                    <span className="text-sm">{activity}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
