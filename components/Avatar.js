"use client"
export default function Avatar({ user, size = 40 }) {
  return (
    <div style={{
      width:size, height:size, minWidth:size, borderRadius:"50%",
      background:"linear-gradient(135deg,#1a2235,#2d3a50)",
      border:"1.5px solid rgba(255,255,255,0.1)",
      display:"flex", alignItems:"center", justifyContent:"center",
      fontSize:size*0.44, flexShrink:0,
      boxShadow:"0 2px 10px rgba(0,0,0,0.5)",
    }}>
      {user?.avatar || "👤"}
    </div>
  )
}
