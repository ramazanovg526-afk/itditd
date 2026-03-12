"use client"
import { ROLES } from "@/lib/data"

export default function Badge({ role }) {
  const r = ROLES[role]
  if (!r || !r.badges.length) return null
  return (
    <span className="inline-flex items-center gap-[3px] ml-1">
      {r.badges.map((b, i) => (
        <span key={i} className={`inline-flex items-center justify-center rounded-full bg-gradient-to-br ${b.grad} text-white font-bold`}
          style={{ width:16, height:16, fontSize:9, boxShadow:`0 0 7px ${b.glow}`, flexShrink:0 }} title={r.label}>
          {b.sym}
        </span>
      ))}
    </span>
  )
}
