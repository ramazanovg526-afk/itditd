"use client"
import { useState } from "react"
import BottomNav from "@/components/BottomNav"
import PostCard  from "@/components/PostCard"
import AdminPanel from "@/components/AdminPanel"
import Avatar from "@/components/Avatar"
import Badge  from "@/components/Badge"
import { CURRENT_USER, INIT_POSTS, INIT_USERS, ROLES } from "@/lib/data"

const S = {
  card: { background:"rgba(255,255,255,0.025)", border:"1px solid rgba(255,255,255,0.07)", borderRadius:20, padding:"18px 20px" },
  input: { background:"rgba(255,255,255,0.04)", border:"1px solid rgba(255,255,255,0.08)", borderRadius:14, padding:"11px 16px", color:"#e2e8f0", fontSize:15, fontFamily:"inherit", outline:"none", width:"100%" },
}

export default function Home() {
  const [page,     setPage]     = useState("feed")
  const [feedTab,  setFeedTab]  = useState("for_you")
  const [posts,    setPosts]    = useState(INIT_POSTS)
  const [users,    setUsers]    = useState(INIT_USERS)
  const [draft,    setDraft]    = useState("")
  const [focused,  setFocused]  = useState(false)

  const me      = users[CURRENT_USER]
  const isAdmin = me?.role === "admin"

  const handleLike   = (id, d)    => setPosts(ps => ps.map(p => p.id===id ? {...p, likes: Math.max(0,p.likes+d)} : p))
  const handleHide   = (id)       => setPosts(ps => ps.map(p => p.id===id ? {...p, hidden:!p.hidden} : p))
  const handleDelete = (id)       => setPosts(ps => ps.filter(p => p.id!==id))
  const handleSetRole= (key, role)=> setUsers(us => ({...us, [key]:{...us[key], role}}))
  const handlePost   = ()         => {
    if (!draft.trim()) return
    setPosts(ps => [{ id:String(Date.now()), author:CURRENT_USER, time:"сейчас", tags:[], content:draft, likes:0, comments:0, reposts:0, views:0, hidden:false, pinned:false }, ...ps])
    setDraft("")
  }

  const sorted = [...posts].sort((a,b) => (b.pinned?1:0)-(a.pinned?1:0))

  return (
    <div style={{ minHeight:"100vh", background:"#07090f", overflowX:"hidden" }}>
      {/* bg glow */}
      <div style={{ position:"fixed", inset:0, pointerEvents:"none", zIndex:0, background:"radial-gradient(ellipse 90% 50% at 50% -10%, rgba(91,110,245,0.09) 0%, transparent 65%)" }} />

      <div style={{ maxWidth:640, margin:"0 auto", padding:"20px 14px 110px", position:"relative", zIndex:1 }}>

        {/* ── HEADER ───────────────────────── */}
        <header className="fadeUp" style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:24 }}>
          <div style={{ display:"flex", alignItems:"center", gap:12 }}>
            <div style={{ width:38, height:38, borderRadius:12, background:"linear-gradient(135deg,#5b6ef5,#3b82f6)", display:"flex", alignItems:"center", justifyContent:"center", fontWeight:900, fontSize:14, color:"#fff", boxShadow:"0 4px 22px rgba(91,110,245,0.45)", letterSpacing:"-0.5px" }}>ИТД</div>
            <div>
              <span style={{ fontWeight:900, fontSize:20, color:"#f1f5f9", letterSpacing:"-0.5px" }}>ИТД<span style={{ color:"#5b6ef5" }}>+</span></span>
              <span style={{ fontSize:10, color:"#5b6ef5", marginLeft:6, background:"rgba(91,110,245,0.14)", border:"1px solid rgba(91,110,245,0.3)", borderRadius:6, padding:"1px 6px", fontWeight:700 }}>v2.5.0</span>
            </div>
          </div>
          <div onClick={() => setPage("profile")} style={{ display:"flex", alignItems:"center", gap:10, cursor:"pointer" }}>
            <div style={{ textAlign:"right" }}>
              <div style={{ display:"flex", alignItems:"center", justifyContent:"flex-end", gap:4 }}>
                <span style={{ fontSize:14, fontWeight:700, color:"#c8d3e0" }}>{CURRENT_USER}</span>
                <Badge role={me?.role} />
              </div>
              <div style={{ fontSize:10, color:"#475569" }}>{ROLES[me?.role]?.label}</div>
            </div>
            <Avatar user={me} size={36} />
          </div>
        </header>

        {/* ══ FEED ═══════════════════════════ */}
        {page === "feed" && <>
          {/* Feed tabs */}
          <div className="fadeUp d1" style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", background:"rgba(255,255,255,0.03)", border:"1px solid rgba(255,255,255,0.07)", borderRadius:18, padding:4, gap:3, marginBottom:14 }}>
            {[["for_you","Для вас"],["clans","Лента кланов"],["subs","Подписки"]].map(([key,label]) => (
              <button key={key} onClick={() => setFeedTab(key)} style={{
                background: feedTab===key?"linear-gradient(135deg,rgba(91,110,245,0.3),rgba(59,130,246,0.18))":"none",
                border:`1px solid ${feedTab===key?"rgba(91,110,245,0.3)":"transparent"}`,
                color: feedTab===key?"#a5b4fc":"#64748b", borderRadius:14,
                padding:"9px 4px", fontSize:13, fontWeight: feedTab===key?700:500,
                cursor:"pointer", transition:"all 0.2s", fontFamily:"inherit",
                boxShadow: feedTab===key?"0 2px 12px rgba(91,110,245,0.2)":"none",
              }}>{label}</button>
            ))}
          </div>

          {/* Compose */}
          <div className="fadeUp d2" style={{ ...S.card, marginBottom:14 }}>
            <div style={{ display:"flex", gap:12, alignItems:"flex-start" }}>
              <Avatar user={me} size={40} />
              <textarea
                value={draft} rows={2}
                onChange={e => setDraft(e.target.value)}
                onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
                placeholder="Что нового?"
                style={{ flex:1, background:"none", border:"none", outline:"none", color:"#e2e8f0", fontSize:15, fontFamily:"inherit", resize:"none", lineHeight:1.6, paddingTop:6 }}
              />
            </div>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginTop:12, paddingTop:12, borderTop:"1px solid rgba(255,255,255,0.05)" }}>
              <div style={{ display:"flex", gap:16 }}>
                {["📎","😊","🎨","📊"].map((ic,i) => (
                  <button key={i} style={{ background:"none", border:"none", cursor:"pointer", fontSize:18, opacity:0.5 }}>{ic}</button>
                ))}
              </div>
              <button onClick={handlePost} style={{
                background: draft.trim()?"linear-gradient(135deg,#5b6ef5,#3b82f6)":"rgba(255,255,255,0.06)",
                border:"none", color: draft.trim()?"#fff":"#475569", borderRadius:999,
                padding:"9px 24px", fontSize:14, fontWeight:700, cursor: draft.trim()?"pointer":"default",
                transition:"all 0.2s", fontFamily:"inherit",
                boxShadow: draft.trim()?"0 4px 20px rgba(91,110,245,0.4)":"none",
              }}>Опубликовать</button>
            </div>
          </div>

          {/* Admin panel */}
          {isAdmin && (
            <div className="fadeUp d3">
              <AdminPanel posts={posts} users={users} onSetRole={handleSetRole} onDeletePost={handleDelete} onHidePost={handleHide} />
            </div>
          )}

          {/* Posts */}
          {sorted.map((post, i) => (
            <PostCard key={post.id} post={post} users={users} onLike={handleLike} onHide={handleHide} onDelete={handleDelete} isAdmin={isAdmin} delay={Math.min(i,3)} />
          ))}
        </>}

        {/* ══ SEARCH ═════════════════════════ */}
        {page === "search" && (
          <div className="fadeUp">
            <div style={{ ...S.card, display:"flex", alignItems:"center", gap:10, marginBottom:20 }}>
              <span style={{ fontSize:18, opacity:0.5 }}>🔍</span>
              <input placeholder="Поиск людей, постов, тегов..." style={{ ...S.input, border:"none", padding:0 }} />
            </div>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8 }}>
              {["#Мемы","#Разработка","#Музыка","#Игры","#Новости","#Аниме"].map((tag,i) => (
                <div key={tag} style={{ ...S.card, cursor:"pointer" }}>
                  <div style={{ fontWeight:700, fontSize:15, color:"#60a5fa" }}>{tag}</div>
                  <div style={{ fontSize:12, color:"#475569", marginTop:3 }}>{(i+1)*137} постов</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ══ NOTIFICATIONS ══════════════════ */}
        {page === "notifications" && (
          <div className="fadeUp">
            {[
              { icon:"❤️", text:"SOUNDOVERLOAD лайкнул ваш пост",    time:"2 мин." },
              { icon:"💬", text:"devMike прокомментировал: «Огонь!»", time:"15 мин." },
              { icon:"👤", text:"Rentaro подписался на вас",           time:"1 ч."   },
              { icon:"🔁", text:"AviasMemes сделал репост",            time:"3 ч."   },
            ].map((n,i) => (
              <div key={i} className={`fadeUp d${i+1}`} style={{ display:"flex", alignItems:"center", gap:14, ...S.card, marginBottom:8 }}>
                <span style={{ fontSize:24 }}>{n.icon}</span>
                <div>
                  <div style={{ fontSize:14, color:"#c8d3e0", fontWeight:600 }}>{n.text}</div>
                  <div style={{ fontSize:12, color:"#475569", marginTop:2 }}>{n.time}</div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ══ PROFILE ════════════════════════ */}
        {page === "profile" && (
          <div className="fadeUp">
            {/* Cover */}
            <div style={{ height:110, borderRadius:"20px 20px 0 0", background:"linear-gradient(135deg,#1a1f35,#0d1117,#1a1535)", border:"1px solid rgba(255,255,255,0.07)", borderBottom:"none", position:"relative", overflow:"hidden" }}>
              <div style={{ position:"absolute", inset:0, background:"radial-gradient(ellipse at 30% 50%, rgba(91,110,245,0.2) 0%, transparent 60%)" }} />
            </div>
            <div style={{ background:"rgba(255,255,255,0.025)", border:"1px solid rgba(255,255,255,0.07)", borderTop:"none", borderRadius:"0 0 20px 20px", padding:"0 20px 24px", marginBottom:16 }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-end", marginTop:-28, marginBottom:14 }}>
                <div style={{ width:72, height:72, borderRadius:"50%", background:"linear-gradient(135deg,#1a2235,#2d3a50)", border:"3px solid #07090f", display:"flex", alignItems:"center", justifyContent:"center", fontSize:34, boxShadow:"0 4px 20px rgba(0,0,0,0.5)" }}>{me?.avatar}</div>
                <button style={{ background:"rgba(255,255,255,0.07)", border:"1px solid rgba(255,255,255,0.12)", color:"#94a3b8", borderRadius:999, padding:"7px 18px", fontSize:13, fontWeight:700, cursor:"pointer", fontFamily:"inherit" }}>Редактировать</button>
              </div>
              <div style={{ display:"flex", alignItems:"center", gap:6, marginBottom:4 }}>
                <span style={{ fontSize:20, fontWeight:900, color:"#f1f5f9" }}>{CURRENT_USER}</span>
                <Badge role={me?.role} />
              </div>
              {isAdmin && (
                <div style={{ display:"inline-flex", alignItems:"center", gap:6, background:"rgba(91,110,245,0.12)", border:"1px solid rgba(91,110,245,0.28)", color:"#a5b4fc", borderRadius:999, padding:"4px 14px", fontSize:12, fontWeight:700, marginBottom:10 }}>
                  👑 Администратор
                </div>
              )}
              <p style={{ color:"#64748b", fontSize:14, marginBottom:16 }}>{me?.bio}</p>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:8 }}>
                {[
                  { label:"Постов",       value: posts.filter(p=>p.author===CURRENT_USER).length },
                  { label:"Подписчиков",  value: me?.followers },
                  { label:"Подписок",     value: me?.following },
                ].map(s => (
                  <div key={s.label} style={{ background:"rgba(255,255,255,0.03)", border:"1px solid rgba(255,255,255,0.07)", borderRadius:14, padding:"12px 8px", textAlign:"center" }}>
                    <div style={{ fontSize:22, fontWeight:900, color:"#5b6ef5" }}>{s.value}</div>
                    <div style={{ fontSize:11, color:"#475569", marginTop:2, fontWeight:600 }}>{s.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ fontSize:12, color:"#3d4a5c", fontWeight:700, letterSpacing:"0.06em", marginBottom:10, paddingLeft:4 }}>МОИ ПОСТЫ</div>
            {posts.filter(p=>p.author===CURRENT_USER).map((post,i) => (
              <PostCard key={post.id} post={post} users={users} onLike={handleLike} onHide={handleHide} onDelete={handleDelete} isAdmin={isAdmin} delay={Math.min(i,3)} />
            ))}
          </div>
        )}
      </div>

      <BottomNav page={page} setPage={setPage} notifCount={4} />
    </div>
  )
}
