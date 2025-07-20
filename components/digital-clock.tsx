"use client"

import { useState, useEffect } from "react"
import { Clock } from "lucide-react"

export function DigitalClock() {
  const [time, setTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date())
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("fr-FR", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    })
  }

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("fr-FR", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  return (
    <div className="bg-white/90 backdrop-blur-sm rounded-lg p-4 shadow-lg border border-white/20">
      <div className="flex items-center space-x-3">
        <div className="w-10 h-10 bg-emerald-500 rounded-full flex items-center justify-center">
          <Clock className="h-5 w-5 text-white" />
        </div>
        <div>
          <div className="text-2xl font-bold text-gray-900 font-mono">{formatTime(time)}</div>
          <div className="text-sm text-gray-600 capitalize">{formatDate(time)}</div>
        </div>
      </div>
    </div>
  )
}
