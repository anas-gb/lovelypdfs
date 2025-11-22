import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function ToolCard({title, implemented}){
  const nav = useNavigate()
  const icon = getIconForTool(title)
  return (
    <div className="card">
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'start'}}>
        <div style={{display:'flex',gap:12,alignItems:'center'}}>
          <div style={{width:44,height:44,display:'grid',placeItems:'center',background:'linear-gradient(135deg, rgba(124,58,237,0.08), rgba(255,107,107,0.06))',borderRadius:10}} dangerouslySetInnerHTML={{__html: icon}} />
          <h3 className="tool-title">{title}</h3>
        </div>
        <div style={{fontSize:12,color: implemented ? 'green' : '#6b7280', background: implemented ? 'rgba(34,197,94,0.08)' : 'rgba(99,102,241,0.04)', padding:'4px 8px', borderRadius:8}}>
          {implemented ? 'Implemented' : 'Coming Soon'}
        </div>
      </div>
      <p className="tool-desc">{`Modern tool UI for ${title}. Upload files and process.`}</p>
      <div className="tool-actions">
        <button className="btn btn-primary" onClick={()=> nav(`/tool/${encodeURIComponent(title)}`)}>Open</button>
        <button className="btn btn-ghost">Docs</button>
      </div>
    </div>
  )
}

function getIconForTool(title){
  const key = title.toLowerCase()
  if(key.includes('merge')|| key.includes('organize')) return '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="3" y="3" width="8" height="8" rx="2" fill="#FF8566"/><rect x="13" y="3" width="8" height="8" rx="2" fill="#FFB86B"/><rect x="3" y="13" width="8" height="8" rx="2" fill="#7EE787"/><rect x="13" y="13" width="8" height="8" rx="2" fill="#7CB6FF"/></svg>'
  if(key.includes('split')) return '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M6 3v18" stroke="#FF8566" stroke-width="2" stroke-linecap="round"/><path d="M18 3v18" stroke="#FF8566" stroke-width="2" stroke-linecap="round"/><path d="M3 12h18" stroke="#FFB86B" stroke-width="2" stroke-linecap="round"/></svg>'
  if(key.includes('compress')) return '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M4 7h16" stroke="#7EE787" stroke-width="2" stroke-linecap="round"/><path d="M4 12h16" stroke="#7EE787" stroke-width="2" stroke-linecap="round"/><path d="M4 17h10" stroke="#7EE787" stroke-width="2" stroke-linecap="round"/></svg>'
  if(key.includes('pdf to word')|| key.includes('word to pdf')) return '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="3" y="3" width="18" height="18" rx="2" fill="#EDF2FF"/><path d="M7 7h10v10H7z" fill="#60A5FA"/></svg>'
  if(key.includes('jpg to pdf')|| key.includes('jpg to')) return '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="3" y="3" width="18" height="18" rx="3" fill="#FFF1F2"/><circle cx="9.5" cy="9.5" r="2" fill="#FB7185"/><path d="M4 18l4-5 3 4 6-8 3 7" stroke="#FB7185" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  return '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="3" y="3" width="18" height="18" rx="4" fill="#F8FAFF"/><path d="M8 12h8" stroke="#9CA3AF" stroke-width="1.5" stroke-linecap="round"/></svg>'
}
