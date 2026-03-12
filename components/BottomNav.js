"use client"
const ITEMS = [
  { key:"feed",          icon:"🏠", label:"Лента" },
  { key:"search",        icon:"🔍", label:"Поиск" },
  { key:"notifications", icon:"🔔", label:"Уведомления" },
  { key:"profile",       icon:"👤", label:"Профиль" },
]
export default function BottomNav({ page, setPage, notifCount=0 }) {
  return (
    <nav style={{
      position:"fixed", bottom:18, left:"50%", transform:"translateX(-50%)",
      background:"rgba(13,17,23,0.9)", backdropFilter:"blur(24px)",
      WebkitBackdropFilter:"blur(24px)",
      border:"1px solid rgba(255,255,255,0.09)", borderRadius:999,
      display:"flex", alignItems:"center", gap:2, padding:"7px 10px",
      boxShadow:"0 12px 48px rgba(0,0,0,0.7)", zIndex:100,
    }}>
      {ITEMS.map(item => {
        const active = page === item.key
        return (
          <button key={item.key} onClick={() => setPage(item.key)} style={{
            display:"flex", flexDirection:"column", alignItems:"center", gap:3,
            padding:"8px 18px", borderRadius:999, minWidth:60,
            background: active ? "linear-gradient(135deg,rgba(91,110,245,0.28),rgba(59,130,246,0.18))" : "transparent",
            border: `1px solid ${active ? "rgba(91,110,245,0.35)" : "transparent"}`,
            cursor:"pointer", transition:"all 0.2s",
            boxShadow: active ? "0 0 20px rgba(91,110,245,0.22)" : "none",
            position:"relative",
          }}>
            <span style={{ fontSize:20, lineHeight:1 }}>{item.icon}</span>
            {item.key === "notifications" && notifCount > 0 && (
              <span style={{
                position:"absolute", top:4, right:10,
                background:"linear-gradient(135deg,#ef4444,#dc2626)",
                color:"#fff", borderRadius:99, fontSize:9, fontWeight:800,
                padding:"1px 5px", border:"1.5px solid #07090f",
              }}>{notifCount}</span>
            )}
            <span style={{ fontSize:10, fontWeight: active?700:500, color: active?"#a5b4fc":"#475569" }}>
              {item.label}
            </span>
          </button>
        )
      })}
    </nav>
  )
}
