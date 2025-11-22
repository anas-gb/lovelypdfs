import React from 'react'
import ToolCard from '../components/ToolCard'

const toolsByCategory = [
  {
    category: 'Organize',
    tools: ['Merge PDF','Split PDF','Organize PDF','Add Page Numbers','Rotate PDF','Crop PDF','Compare PDF','PDF to PDF/A']
  },
  {
    category: 'Optimize',
    tools: ['Compress PDF','Repair PDF']
  },
  {
    category: 'Convert (PDF → Other)',
    tools: ['PDF to Word','PDF to PowerPoint','PDF to Excel','PDF to JPG','OCR PDF','HTML to PDF']
  },
  {
    category: 'Convert (Other → PDF)',
    tools: ['Word to PDF','PowerPoint to PDF','Excel to PDF','JPG to PDF','Scan to PDF']
  },
  {
    category: 'Edit & Security',
    tools: ['Edit PDF','Watermark PDF','Redact PDF','Protect PDF','Unlock PDF','Sign PDF']
  },
  {
    category: 'Other',
    tools: ['Create Workflow','Desktop App','Mobile App','Business Solutions','iLoveIMG tools']
  }
]

export default function Tools(){
  return (
    <div>
      {toolsByCategory.map(cat=> (
        <section key={cat.category} style={{marginBottom: 20}}>
          <h2>{cat.category}</h2>
          <div style={{display:'flex',flexWrap:'wrap',gap:12}}>
            {cat.tools.map(t => <ToolCard key={t} title={t} implemented={implementedTools.has(t)} />)}
          </div>
        </section>
      ))}
    </div>
  )
}

// Tools that have working backend implementations in the scaffold
const implementedTools = new Set([
  'Merge PDF',
  'Organize PDF',
  'Split PDF',
  'Rotate PDF',
  'Add Page Numbers',
  'Watermark PDF',
  'Redact PDF',
  'Crop PDF',
  'JPG to PDF',
  'Compress PDF'
])
