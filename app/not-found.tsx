"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Home, ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-blue-50 to-purple-50 flex items-center justify-center p-4">
      {/* Декоративные элементы */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-20 w-16 h-10 bg-white/30 rounded-full blur-sm animate-float"></div>
        <div className="absolute top-40 right-32 w-20 h-12 bg-white/25 rounded-full blur-sm animate-float-delayed"></div>
        <div className="absolute bottom-40 left-32 w-18 h-10 bg-white/30 rounded-full blur-sm animate-float"></div>

        {/* Цветочки */}
        <div className="absolute top-16 right-16 w-8 h-8 bg-pink-300/40 rounded-full animate-pulse"></div>
        <div className="absolute bottom-32 right-40 w-7 h-7 bg-yellow-300/40 rounded-full animate-pulse"></div>
        <div className="absolute bottom-80 left-40 w-5 h-5 bg-blue-300/40 rounded-full animate-pulse"></div>
      </div>

      <Card className="bg-white/80 backdrop-blur-sm shadow-2xl border-0 max-w-md w-full animate-fade-in-up">
        <CardContent className="p-8 text-center space-y-6">
          {/* Большая цифра 404 */}
          <div className="text-8xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 animate-bounce">
            404
          </div>

          {/* Логотип */}
          <div className="flex justify-center">
            <img src="/logo.png" alt="Академия Детства" className="w-24 h-24 animate-wiggle" />
          </div>

          {/* Сообщение */}
          <div className="space-y-2">
            <h1 className="text-2xl font-bold text-purple-700">Упс! Страница потерялась</h1>
            <p className="text-gray-600">
              Кажется, эта страница ушла играть в прятки и забыла вернуться. Давайте найдем дорогу домой!
            </p>
          </div>

          {/* Кнопки */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/">
              <Button className="bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white w-full sm:w-auto">
                <Home className="w-4 h-4 mr-2" />
                На главную
              </Button>
            </Link>
            <Button
              variant="outline"
              onClick={() => window.history.back()}
              className="border-purple-300 text-purple-600 hover:bg-purple-50 w-full sm:w-auto"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Назад
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
