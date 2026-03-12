"use client"
import { useState } from "react"
import Avatar from "./Avatar"
import Badge from "./Badge"

export default function PostCard({ post, users, onLike, onHide, onDelete, isAdmin, delay=0 }) {
  const [liked, setLiked] = useState(false)
  const user = users[post.author]
  if (post.hidden && !isAdmin) return null

  const handleLike = () => {
    onLike(post.id, liked ? -1 : 1)
    setLiked(!liked)
  }

  return (
    <article className={`fadeUp d${delay+1}`} style={{
      background: post.hidden ? "rgba(239,68,68,0.04)" : post.pinned ? "rgba(91,110,245,0.04)" : "rgba(255,255,255,0.025)",
      border: `1px solid ${post.hidden ? "rgba(239,68,68,0.2)" : post.pinned ? "rgba(91,110,245,0.2)" : "rgba(255,255,255,0.07)"}`,
      borderRadius:20, padding:"18px 20px", marginBottom:10,
      backdropFilter:"blur(8px)", position:"relative", overflow:"hidden",
      transition:"border-color 0.2s, transform 0.15s",
    }}
      onMouseEnter={e => e.currentTarget.style.transform="translateY(-1px)"}
      onMouseLeave={e => e.currentTarget.style.transform="translateY(0)"}
    >
      {post.pinned && <div style={{ position:"absolute", top:0, left:0, right:0, height:2, background:"linear-gradient(90deg,#5b6ef5,#3b82f6)" }} />}
      {post.hidden && (
        <div style={{ background:"rgba(239,68,68,0.12)", border:"1px solid rgba(239,68,68,0.25)", borderRadius:8, padding:"3px 12px", fontSize:11, color:"#f87171", textAlign:"center", marginBottom:12, fontWeight:700 }}>
          🚫 СКРЫТ АДМИНИСТРАТОРОМ
        </div>
      )}

      {/* Header */}
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:12 }}>
        <div style={{ display:"flex", alignItems:"center", gap:12 }}>
          <Avatar user={user} size={42} />
          <div>
            <div style={{ display:"flex", alignItems:"center", flexWrap:"wrap", gap:4 }}>
              <span style={{ fontWeight:800, fontSize:15, color:"#f1f5f9" }}>{user?.name || post.author}</span>
              <Badge role={user?.role} />
              <span style={{ color:"#3d4a5c", fontSize:13 }}>{post.time}</span>
            </div>
            {post.tags.length > 0 && (
              <div style={{ marginTop:3 }}>
                {post.tags.map(t => <span key={t} style={{ color:"#60a5fa", fontSize:12, fontWeight:600, marginRight:6 }}>{t}</span>)}
              </div>
            )}
          </div>
        </div>
        <div style={{ display:"flex", alignItems:"center", gap:6 }}>
          {isAdmin && <>
            <button onClick={() => onHide(post.id)} style={{ background: post.hidden?"rgba(34,197,94,0.12)":"rgba(234,179,8,0.12)", border:`1px solid ${post.hidden?"rgba(34,197,94,0.3)":"rgba(234,179,8,0.3)"}`, color: post.hidden?"#86efac":"#fde047", borderRadius:10, padding:"3px 9px", fontSize:11, cursor:"pointer", fontWeight:700 }}>
              {post.hidden ? "Показать" : "Скрыть"}
            </button>
            <button onClick={() => onDelete(post.id)} style={{ background:"rgba(239,68,68,0.12)", border:"1px solid rgba(239,68,68,0.3)", color:"#f87171", borderRadius:10, padding:"3px 9px", fontSize:11, cursor:"pointer", fontWeight:700 }}>
              Удалить
            </button>
          </>}
          <span style={{ color:"#3d4a5c", fontSize:20, cursor:"pointer" }}>⋯</span>
        </div>
      </div>

      <p style={{ color:"#c8d3e0", fontSize:15, lineHeight:1.65, marginBottom:14 }}>{post.content}</p>

      {/* Footer */}
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", paddingTop:12, borderTop:"1px solid rgba(255,255,255,0.05)" }}>
        <div style={{ display:"flex", gap:20 }}>
          {[
            { icon: liked?"❤️":"🤍", count: post.likes+(liked?1:0), action: handleLike, active: liked },
            { icon:"💬", count: post.comments, action: null },
            { icon:"🔁", count: post.reposts,  action: null },
          ].map((btn, i) => (
            <button key={i} onClick={btn.action} style={{ background:"none", border:"none", cursor: btn.action?"pointer":"default", fontSize:13, fontWeight:600, color: btn.active?"#f43f5e":"#64748b", display:"flex", alignItems:"center", gap:5 }}>
              <span style={{ fontSize:17 }}>{btn.icon}</span>{btn.count}
            </button>
          ))}
        </div>
        <span style={{ color:"#3d4a5c", fontSize:13, display:"flex", alignItems:"center", gap:4 }}>👁 {post.views}</span>
      </div>
    </article>
  )
}
