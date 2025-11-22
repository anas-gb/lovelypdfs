const express = require('express')
const router = express.Router()
const multer = require('multer')
const fs = require('fs')
const path = require('path')
const { PDFDocument, rgb, StandardFonts } = require('pdf-lib')
const tmp = require('tmp')

const uploadDir = path.join(__dirname, '..', '..', 'tmp_uploads')
if(!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true })
const upload = multer({ dest: uploadDir })

const allTools = [
  'Merge PDF','Split PDF','Compress PDF','PDF to Word','PDF to PowerPoint','PDF to Excel','Word to PDF','PowerPoint to PDF','Excel to PDF','Edit PDF','PDF to JPG','JPG to PDF','Sign PDF','Watermark PDF','Rotate PDF','HTML to PDF','Unlock PDF','Protect PDF','Organize PDF','PDF to PDF/A','Repair PDF','Add Page Numbers','Scan to PDF','OCR PDF','Compare PDF','Redact PDF','Crop PDF','Create Workflow'
]

// List available tools
router.get('/', (req, res) => {
  res.json({tools: allTools})
})

// Utility to clean up temp files
function safeUnlink(filePath){
  if(!filePath) return
  fs.unlink(filePath, ()=>{})
}

// Process tool with uploaded files
router.post('/process/:tool', upload.array('files', 10), async (req, res) => {
  const tool = req.params.tool
  if(!allTools.includes(tool)) return res.status(404).json({error: 'Tool not found'})
  try{
    // Many tools accept one or more files. For this scaffold we'll implement several common operations using pdf-lib.
    if(['Merge PDF','Organize PDF'].includes(tool)){
      // merge all uploaded PDFs in order
      const mergedPdf = await PDFDocument.create()
      for(const f of req.files){
        const bytes = fs.readFileSync(f.path)
        const donor = await PDFDocument.load(bytes)
        const copied = await mergedPdf.copyPages(donor, donor.getPageIndices())
        copied.forEach(p => mergedPdf.addPage(p))
      }
      const out = await mergedPdf.save()
      // cleanup
      req.files.forEach(f=> safeUnlink(f.path))
      res.setHeader('Content-Type','application/pdf')
      return res.send(Buffer.from(out))
    }

    if(tool === 'Split PDF'){
      // expects query ?pages=1-3,5 or ?pages=2 or no query
      if(!req.files || req.files.length === 0) return res.status(400).json({error:'No file uploaded'})
      const f = req.files[0]
      const bytes = fs.readFileSync(f.path)
      const doc = await PDFDocument.load(bytes)
      const total = doc.getPageCount()
      const ranges = req.query.pages || req.body.pages || null
      let pageIndices = []
      if(!ranges){
        pageIndices = [0]
      } else {
        const m = ranges.match(/(\d+)-(\d+)/)
        if(m){
          const a = Math.max(1, parseInt(m[1]))
          const b = Math.min(total, parseInt(m[2]))
          for(let i=a;i<=b;i++) pageIndices.push(i-1)
        } else {
          const single = parseInt(ranges)
          if(!isNaN(single) && single>=1 && single<=total) pageIndices=[single-1]
        }
      }
      const outPdf = await PDFDocument.create()
      const copied = await outPdf.copyPages(doc, pageIndices)
      copied.forEach(p=> outPdf.addPage(p))
      const out = await outPdf.save()
      safeUnlink(f.path)
      res.setHeader('Content-Type','application/pdf')
      return res.send(Buffer.from(out))
    }

    if(tool === 'Rotate PDF'){
      if(!req.files || req.files.length === 0) return res.status(400).json({error:'No file uploaded'})
      const f = req.files[0]
      const degrees = parseInt(req.body.degrees || '90')
      const bytes = fs.readFileSync(f.path)
      const doc = await PDFDocument.load(bytes)
      const outPdf = await PDFDocument.create()
      const copied = await outPdf.copyPages(doc, doc.getPageIndices())
      copied.forEach(page=>{
        const p = outPdf.addPage(page)
        p.setRotation({ type: 'degrees', angle: degrees })
      })
      const out = await outPdf.save()
      safeUnlink(f.path)
      res.setHeader('Content-Type','application/pdf')
      return res.send(Buffer.from(out))
    }

    if(tool === 'Add Page Numbers'){
      if(!req.files || req.files.length === 0) return res.status(400).json({error:'No file uploaded'})
      const f = req.files[0]
      const bytes = fs.readFileSync(f.path)
      const doc = await PDFDocument.load(bytes)
      const font = await doc.embedFont(StandardFonts.Helvetica)
      const total = doc.getPageCount()
      for(let i=0;i<total;i++){
        const page = doc.getPage(i)
        const { width, height } = page.getSize()
        const text = `${i+1} / ${total}`
        page.drawText(text, { x: width - 80, y: 20, size: 10, font, color: rgb(0.5,0.5,0.5) })
      }
      const out = await doc.save()
      safeUnlink(f.path)
      res.setHeader('Content-Type','application/pdf')
      return res.send(Buffer.from(out))
    }

    if(tool === 'Watermark PDF'){
      if(!req.files || req.files.length === 0) return res.status(400).json({error:'No file uploaded'})
      const text = req.body.text || 'LovelyPDFs'
      const f = req.files[0]
      const bytes = fs.readFileSync(f.path)
      const doc = await PDFDocument.load(bytes)
      const font = await doc.embedFont(StandardFonts.Helvetica)
      for(const i of doc.getPageIndices()){
        const page = doc.getPage(i)
        const { width, height } = page.getSize()
        page.drawText(text, { x: width/2 - 100, y: height/2, size: 36, font, color: rgb(0.75,0.75,0.75), rotate: { type: 'degrees', angle: -45 } })
      }
      const out = await doc.save()
      safeUnlink(f.path)
      res.setHeader('Content-Type','application/pdf')
      return res.send(Buffer.from(out))
    }

    if(tool === 'Redact PDF'){
      // very simple redact: cover center area with black rectangle
      if(!req.files || req.files.length === 0) return res.status(400).json({error:'No file uploaded'})
      const f = req.files[0]
      const bytes = fs.readFileSync(f.path)
      const doc = await PDFDocument.load(bytes)
      for(const i of doc.getPageIndices()){
        const page = doc.getPage(i)
        const { width, height } = page.getSize()
        page.drawRectangle({ x: width*0.1, y: height*0.4, width: width*0.8, height: 40, color: rgb(0,0,0) })
      }
      const out = await doc.save()
      safeUnlink(f.path)
      res.setHeader('Content-Type','application/pdf')
      return res.send(Buffer.from(out))
    }

    if(tool === 'Crop PDF'){
      // crop by trimming box set in body: left, bottom, right, top (values in points)
      if(!req.files || req.files.length === 0) return res.status(400).json({error:'No file uploaded'})
      const f = req.files[0]
      const bytes = fs.readFileSync(f.path)
      const doc = await PDFDocument.load(bytes)
      const outPdf = await PDFDocument.create()
      const left = parseFloat(req.body.left || '0')
      const bottom = parseFloat(req.body.bottom || '0')
      const right = parseFloat(req.body.right || '0')
      const top = parseFloat(req.body.top || '0')
      const copied = await outPdf.copyPages(doc, doc.getPageIndices())
      copied.forEach((page, idx)=>{
        const src = outPdf.addPage(page)
        const { width, height } = src.getSize()
        const newWidth = Math.max(0, width - left - right)
        const newHeight = Math.max(0, height - top - bottom)
        src.setSize(newWidth, newHeight)
      })
      const out = await outPdf.save()
      safeUnlink(f.path)
      res.setHeader('Content-Type','application/pdf')
      return res.send(Buffer.from(out))
    }

    if(tool === 'JPG to PDF'){
      // Accept one or more images and create a PDF where each image is a page
      if(!req.files || req.files.length === 0) return res.status(400).json({error:'No files uploaded'})
      const outPdf = await PDFDocument.create()
      for(const f of req.files){
        const bytes = fs.readFileSync(f.path)
        let img
        try{
          // Try JPEG first
          img = await outPdf.embedJpg(bytes)
        }catch(e){
          // Fallback to PNG
          try{ img = await outPdf.embedPng(bytes) }catch(e2){ img = null }
        }
        if(!img) continue
        const page = outPdf.addPage([img.width, img.height])
        page.drawImage(img, { x: 0, y: 0, width: img.width, height: img.height })
      }
      const out = await outPdf.save()
      req.files.forEach(f=> safeUnlink(f.path))
      res.setHeader('Content-Type','application/pdf')
      return res.send(Buffer.from(out))
    }

    if(tool === 'Compress PDF'){
      // Simple recompress: load and resave using pdf-lib. This is not a full compression implementation
      if(!req.files || req.files.length === 0) return res.status(400).json({error:'No file uploaded'})
      const f = req.files[0]
      const bytes = fs.readFileSync(f.path)
      const doc = await PDFDocument.load(bytes)
      // Note: pdf-lib doesn't provide explicit compression options; saving may reduce size in some cases
      const out = await doc.save()
      safeUnlink(f.path)
      res.setHeader('Content-Type','application/pdf')
      return res.send(Buffer.from(out))
    }

    // Fallback: just return placeholder
    req.files.forEach(f=> safeUnlink(f.path))
    return res.json({status:'ok', tool, message:'Tool not implemented in backend scaffold yet.'})
  }catch(err){
    req.files && req.files.forEach(f=> safeUnlink(f.path))
    console.error(err)
    return res.status(500).json({error: String(err)})
  }
})

module.exports = router
