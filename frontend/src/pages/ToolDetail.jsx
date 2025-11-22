import React, { useState } from 'react'
import { useParams } from 'react-router-dom'

export default function ToolDetail(){
  const { toolName } = useParams()
  const tool = decodeURIComponent(toolName || '')
  const [files, setFiles] = useState([])
  const [busy, setBusy] = useState(false)
  const [resultUrl, setResultUrl] = useState(null)
  const [message, setMessage] = useState(null)
  const [pagesInput, setPagesInput] = useState('')
  const [degrees, setDegrees] = useState('90')
  const [watermarkText, setWatermarkText] = useState('LovelyPDFs Demo')
  const [cropLeft, setCropLeft] = useState('0')
  const [cropBottom, setCropBottom] = useState('0')
  const [cropRight, setCropRight] = useState('0')
  const [cropTop, setCropTop] = useState('0')

  function onFiles(e){
    setFiles(Array.from(e.target.files))
  }

  async function submit(e){
    e.preventDefault()
    if(files.length===0){ setMessage('Please choose at least one file'); return }
    const fd = new FormData()
    files.forEach(f=> fd.append('files', f))
    // optional extra params per tool
    if(tool === 'Rotate PDF') fd.append('degrees', degrees)
    if(tool === 'Watermark PDF') fd.append('text', watermarkText)
    if(tool === 'Split PDF' && pagesInput) fd.append('pages', pagesInput)
    if(tool === 'Crop PDF'){
      fd.append('left', cropLeft)
      fd.append('bottom', cropBottom)
      fd.append('right', cropRight)
      fd.append('top', cropTop)
    }
    setBusy(true)
    setMessage(null)
    setResultUrl(null)
    try{
      const resp = await fetch(`/api/tools/process/${encodeURIComponent(tool)}`, { method:'POST', body: fd })
      if(!resp.ok){
        // Try to show useful error information (JSON or plain text)
        const text = await resp.text().catch(()=> null)
        let parsed = null
        try{ parsed = text ? JSON.parse(text) : null }catch(e){}
        setMessage(parsed?.error || text || `Processing failed (status ${resp.status})`)
      } else {
        const contentType = resp.headers.get('content-type') || ''
        if(contentType.includes('application/pdf')){
          const blob = await resp.blob()
          const url = URL.createObjectURL(blob)
          setResultUrl(url)
        } else {
          // Server returned non-PDF success (maybe a message)
          const text = await resp.text().catch(()=> null)
          setMessage(text || 'Processing returned non-PDF response')
        }
      }
    }catch(err){
      console.error(err)
      setMessage('Network error')
    }finally{ setBusy(false) }
  }

  return (
    <div className="container">
      <div className="hero">
        <h2 style={{margin:0}}>{tool}</h2>
        <p className="small-muted">Upload files and run the tool. This demo implements several operations in the backend.</p>
      </div>

      <form onSubmit={submit} className="card">
        <div style={{display:'flex',gap:12,alignItems:'center',flexWrap:'wrap'}}>
          <div style={{flex:1}}>
            <label className="small-muted">Files</label>
            <div className="upload-area" style={{marginTop:8}}>
              <input type="file" multiple onChange={onFiles} />
              <div style={{marginTop:8}} className="small-muted">{files.length} file(s) selected</div>
            </div>
          </div>
          <div style={{width:280}}>
            <label className="small-muted">Options</label>
            <div style={{marginTop:8}}>
              {tool === 'Split PDF' && (
                <div>
                  <label className="small-muted">Pages (e.g. 1-3 or 2)</label>
                  <input value={pagesInput} onChange={e=>setPagesInput(e.target.value)} placeholder="1-3" style={{width:'100%',marginTop:6,padding:8,borderRadius:8,border:'1px solid #eee'}} />
                </div>
              )}

              {tool === 'Rotate PDF' && (
                <div>
                  <label className="small-muted">Degrees</label>
                  <input value={degrees} onChange={e=>setDegrees(e.target.value)} style={{width:'100%',marginTop:6,padding:8,borderRadius:8,border:'1px solid #eee'}} />
                </div>
              )}

              {tool === 'Watermark PDF' && (
                <div>
                  <label className="small-muted">Watermark Text</label>
                  <input value={watermarkText} onChange={e=>setWatermarkText(e.target.value)} style={{width:'100%',marginTop:6,padding:8,borderRadius:8,border:'1px solid #eee'}} />
                </div>
              )}

              {tool === 'Crop PDF' && (
                <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:8}}>
                  <div>
                    <label className="small-muted">Left</label>
                    <input value={cropLeft} onChange={e=>setCropLeft(e.target.value)} style={{width:'100%',marginTop:6,padding:8,borderRadius:8,border:'1px solid #eee'}} />
                  </div>
                  <div>
                    <label className="small-muted">Right</label>
                    <input value={cropRight} onChange={e=>setCropRight(e.target.value)} style={{width:'100%',marginTop:6,padding:8,borderRadius:8,border:'1px solid #eee'}} />
                  </div>
                  <div>
                    <label className="small-muted">Bottom</label>
                    <input value={cropBottom} onChange={e=>setCropBottom(e.target.value)} style={{width:'100%',marginTop:6,padding:8,borderRadius:8,border:'1px solid #eee'}} />
                  </div>
                  <div>
                    <label className="small-muted">Top</label>
                    <input value={cropTop} onChange={e=>setCropTop(e.target.value)} style={{width:'100%',marginTop:6,padding:8,borderRadius:8,border:'1px solid #eee'}} />
                  </div>
                </div>
              )}

              {!['Split PDF','Rotate PDF','Watermark PDF','Crop PDF'].includes(tool) && (
                <div className="small-muted">No extra options</div>
              )}
            </div>
          </div>
        </div>

        <div style={{display:'flex',gap:8,marginTop:12}}>
          <button className="btn btn-primary" disabled={busy}>{busy? 'Processing...':'Run'}</button>
          <button type="button" className="btn btn-ghost" onClick={()=>{setFiles([]); setResultUrl(null); setMessage(null)}}>Reset</button>
        </div>

        {message && <div style={{marginTop:12,color:'#b91c1c'}}>{message}</div>}
        {resultUrl && (
+          <div style={{marginTop:12}}>
+            <a className="btn btn-ghost" href={resultUrl} target="_blank" rel="noreferrer">Download result</a>
+          </div>
         )}
      </form>

    </div>
  )
}
