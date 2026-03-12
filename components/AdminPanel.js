"use client"
import { useState } from "react"
import Avatar from "./Avatar"
import Badge from "./Badge"
import { ROLES } from "@/lib/data"

export default function AdminPanel({ posts, users, onSetRole, onDeletePost, onHidePost }) {
  const [tab, setTab] = useState("overview")
  const tabs = [{ key:"overview",label:"📊 Обзор" },{ key:"users",label:"👥 Юзеры" },{ key:"posts",label:"📝 Посты" }]
  const stats = [
    { label:"Постов",        value:posts.length,                                              color:"#5b6ef5", bg:"rgba(91,110,245,0.1)"  },
    { label:"Скрытых",       value:posts.filter(p=>p.hidden).length,                          color:"#f59e0b", bg:"rgba(245,158,11,0.1)"  },
    { label:"Пользователей", value:Object.keys(users).length,                                 color:"#22c55e", bg:"rgba(34,197,94,0.1)"   },
    { label:"Разрабов",      value:Object.values(users).filter(u=>u.role==="dev").length,     color:"#3b82f6", bg:"rgba(59,130,246,0.1)"  },
  ]
  return (
    <div style={{ background:"rgba(91,110,245,0.04)", border:"1px solid rgba(91,110,245,0.18)", borderRadius:20, padding:"18px 20px", marginBottom:14 }}>
      <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:16 }}>
        <div className="glowPulse" style={{ width:34, height:34, borderRadius:"50%", background:"linear-gradient(135deg,#5b6ef5,#8b5cf6)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:16 }}>👑</div>
        <div>
          <div style={{ fontWeight:800, fontSize:15, color:"#a5b4fc" }}>Панель Администратора</div>
          <div style={{ fontSize:11, color:"#475569" }}>Полный доступ • bibnaq</div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display:"flex", gap:3, background:"rgba(255,255,255,0.03)", border:"1px solid rgba(255,255,255,0.06)", borderRadius:14, padding:4, marginBottom:14 }}>
        {tabs.map(t => (
          <button key={t.key} onClick={() => setTab(t.key)} style={{
            flex:1, background: tab===t.key?"linear-gradient(135deg,rgba(91,110,245,0.3),rgba(59,130,246,0.2))":"none",
            border:`1px solid ${tab===t.key?"rgba(91,110,245,0.35)":"transparent"}`,
            color: tab===t.key?"#a5b4fc":"#64748b", borderRadius:10, padding:"7px 4px",
            fontSize:12, fontWeight: tab===t.key?700:500, cursor:"pointer", fontFamily:"inherit"
          }}>{t.label}</button>
        ))}
      </div>

      {tab === "overview" && (
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8 }}>
          {stats.map(s => (
            <div key={s.label} style={{ background:s.bg, border:`1px solid ${s.color}33`, borderRadius:14, padding:"14px 16px" }}>
              <div style={{ fontSize:26, fontWeight:900, color:s.color }}>{s.value}</div>
              <div style={{ fontSize:11, color:"#64748b", marginTop:2, fontWeight:600 }}>{s.label}</div>
            </div>
          ))}
        </div>
      )}

      {tab === "users" && (
        <div style={{ display:"flex", flexDirection:"column", gap:6 }}>
          {Object.entries(users).map(([key, u]) => (
            <div key={key} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", background:"rgba(255,255,255,0.03)", border:"1px solid rgba(255,255,255,0.07)", borderRadius:12, padding:"8px 12px" }}>
              <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                <Avatar user={u} size={32} />
                <div>
                  <div style={{ display:"flex", alignItems:"center", gap:4 }}>
                    <span style={{ fontWeight:700, fontSize:13, color:"#e2e8f0" }}>{u.name}</span>
                    <Badge role={u.role} />
                  </div>
                  <span style={{ fontSize:10, color:"#475569", background:"rgba(255,255,255,0.05)", borderRadius:5, padding:"1px 5px", fontWeight:600 }}>{ROLES[u.role]?.label}</span>
                </div>
              </div>
              {key !== "bibnaq" && (
                <select value={u.role} onChange={e => onSetRole(key, e.target.value)} style={{ background:"#111827", border:"1px solid rgba(255,255,255,0.1)", color:"#94a3b8", borderRadius:8, padding:"4px 8px", fontSize:11, cursor:"pointer", fontFamily:"inherit" }}>
                  {Object.keys(ROLES).map(r => <option key={r} value={r}>{r}</option>)}
                </select>
              )}
            </div>
          ))}
        </div>
      )}

      {tab === "posts" && (
        <div style={{ display:"flex", flexDirection:"column", gap:6 }}>
          {posts.map(p => (
            <div key={p.id} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", background: p.hidden?"rgba(239,68,68,0.05)":"rgba(255,255,255,0.03)", border:`1px solid ${p.hidden?"rgba(239,68,68,0.2)":"rgba(255,255,255,0.07)"}`, borderRadius:10, padding:"7px 11px" }}>
              <div style={{ flex:1, minWidth:0 }}>
                <span style={{ fontWeight:700, fontSize:11, color:"#94a3b8" }}>{p.author} </span>
                <span style={{ fontSize:11, color:"#64748b", overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap", display:"inline-block", maxWidth:180, verticalAlign:"bottom" }}>{p.content}</span>
              </div>
              <div style={{ display:"flex", gap:5, marginLeft:8 }}>
                <button onClick={() => onHidePost(p.id)} style={{ background: p.hidden?"rgba(34,197,94,0.12)":"rgba(234,179,8,0.1)", border:`1px solid ${p.hidden?"rgba(34,197,94,0.3)":"rgba(234,179,8,0.3)"}`, color: p.hidden?"#86efac":"#fde047", borderRadius:7, padding:"2px 7px", fontSize:10, cursor:"pointer", fontWeight:700 }}>{p.hidden?"Показать":"Скрыть"}</button>
                <button onClick={() => onDeletePost(p.id)} style={{ background:"rgba(239,68,68,0.1)", border:"1px solid rgba(239,68,68,0.3)", color:"#f87171", borderRadius:7, padding:"2px 7px", fontSize:10, cursor:"pointer", fontWeight:700 }}>✕</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
