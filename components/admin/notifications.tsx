"use client"

import { useEffect, useState } from "react"
import { createClient } from "@/lib/supabase-browser"
import { Bell, ShoppingBag, CalendarCheck, X } from "lucide-react"

type Notification = {
  id: string
  type: "reservation" | "order"
  message: string
  time: Date
}

export function AdminNotifications() {
  const supabase = createClient()
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [showPanel, setShowPanel] = useState(false)

  useEffect(() => {
    // Écouter les nouvelles réservations en temps réel
    const reservationChannel = supabase
      .channel("admin-reservations")
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "reservations" },
        (payload) => {
          const newRes = payload.new as any
          const notif: Notification = {
            id: `res-${newRes.id}`,
            type: "reservation",
            message: `Nouvelle réservation de ${newRes.full_name ?? "un client"} pour ${newRes.guests ?? "?"} personnes`,
            time: new Date(),
          }
          setNotifications((prev) => [notif, ...prev].slice(0, 20))
          playNotificationSound()
        }
      )
      .subscribe()

    // Écouter les nouvelles commandes en temps réel
    const orderChannel = supabase
      .channel("admin-orders")
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "orders" },
        (payload) => {
          const newOrder = payload.new as any
          const notif: Notification = {
            id: `ord-${newOrder.id}`,
            type: "order",
            message: `Nouvelle commande de ${newOrder.full_name} : ${newOrder.item_name} (${newOrder.price?.toLocaleString()} FCFA)`,
            time: new Date(),
          }
          setNotifications((prev) => [notif, ...prev].slice(0, 20))
          playNotificationSound()
        }
      )
      .subscribe()

    return () => {
      supabase.removeChannel(reservationChannel)
      supabase.removeChannel(orderChannel)
    }
  }, [])

  function playNotificationSound() {
    try {
      const ctx = new AudioContext()
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.frequency.value = 880
      osc.type = "sine"
      gain.gain.setValueAtTime(0.3, ctx.currentTime)
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.5)
      osc.start(ctx.currentTime)
      osc.stop(ctx.currentTime + 0.5)
    } catch {
      // Audio not available
    }
  }

  function clearAll() {
    setNotifications([])
    setShowPanel(false)
  }

  function dismissNotif(id: string) {
    setNotifications((prev) => prev.filter((n) => n.id !== id))
  }

  const unreadCount = notifications.length

  return (
    <div className="relative">
      {/* Bell Button */}
      <button
        onClick={() => setShowPanel(!showPanel)}
        className="relative p-2.5 rounded-xl text-white/50 hover:text-white hover:bg-white/[0.05] transition-all"
      >
        <Bell size={20} />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full text-[10px] font-bold text-white flex items-center justify-center animate-pulse">
            {unreadCount > 9 ? "9+" : unreadCount}
          </span>
        )}
      </button>

      {/* Panel */}
      {showPanel && (
        <div className="absolute right-0 top-12 w-80 bg-[#1A1A1A] border border-[#C9963B]/20 rounded-2xl shadow-2xl z-50 overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3 border-b border-white/5">
            <h3 className="text-white text-sm font-bold">Notifications</h3>
            {notifications.length > 0 && (
              <button
                onClick={clearAll}
                className="text-[10px] text-[#C9963B] hover:underline"
              >
                Tout effacer
              </button>
            )}
          </div>

          <div className="max-h-72 overflow-y-auto">
            {notifications.length === 0 ? (
              <div className="py-8 text-center text-white/30 text-sm">
                Aucune notification
              </div>
            ) : (
              notifications.map((notif) => (
                <div
                  key={notif.id}
                  className="flex items-start gap-3 px-4 py-3 border-b border-white/[0.04] hover:bg-white/[0.03] transition-colors"
                >
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                    notif.type === "reservation"
                      ? "bg-blue-500/15 text-blue-400"
                      : "bg-[#C9963B]/15 text-[#C9963B]"
                  }`}>
                    {notif.type === "reservation" ? <CalendarCheck size={14} /> : <ShoppingBag size={14} />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-white/80 text-xs leading-relaxed">{notif.message}</p>
                    <p className="text-white/30 text-[10px] mt-1">
                      {notif.time.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" })}
                    </p>
                  </div>
                  <button
                    onClick={() => dismissNotif(notif.id)}
                    className="text-white/20 hover:text-white/60 transition-colors flex-shrink-0"
                  >
                    <X size={12} />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  )
}
