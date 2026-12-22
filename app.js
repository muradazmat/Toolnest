const PDFLib = window.PDFLib;
if(window.pdfjsLib){pdfjsLib.GlobalWorkerOptions.workerSrc='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';}
const tools=[
{id:'compress-pdf',name:'Compress PDF',desc:'Re-save a PDF to remove some redundant structure. Size reduction is not guaranteed.',icon:'▤',cat:'PDF'},
{id:'merge-pdf',name:'Merge PDF',desc:'Combine multiple PDF files into one document.',icon:'⇶',cat:'PDF'},
{id:'jpg-to-pdf',name:'JPG to PDF',desc:'Turn one or more JPG or PNG images into a PDF.',icon:'▧',cat:'PDF'},
{id:'pdf-to-jpg',name:'PDF to JPG',desc:'Convert each page of a PDF into a JPG image.',icon:'▣',cat:'PDF'},
{id:'split-pdf',name:'Split PDF',desc:'Extract a page range into a new PDF file.',icon:'✂',cat:'PDF'},
{id:'rotate-pdf',name:'Rotate PDF',desc:'Rotate every page in your PDF by 90, 180 or 270 degrees.',icon:'↻',cat:'PDF'},
{id:'image-compressor',name:'Image Compressor',desc:'Reduce JPG, PNG or WebP image file size.',icon:'◫',cat:'IMAGE'},
{id:'image-resizer',name:'Image Resizer',desc:'Resize an image to custom pixel dimensions.',icon:'⤢',cat:'IMAGE'},
{id:'png-to-jpg',name:'PNG to JPG',desc:'Convert PNG images to compact JPG files.',icon:'▧',cat:'IMAGE'},
{id:'jpg-to-png',name:'JPG to PNG',desc:'Convert JPG images into PNG format.',icon:'▧',cat:'IMAGE'},
{id:'image-cropper',name:'Image Cropper',desc:'Crop an image to a custom rectangular area.',icon:'⌗',cat:'IMAGE'},
{id:'resize-image-to-kb',name:'Resize Image to KB',desc:'Try different image quality levels to approach a target file size.',icon:'⇣',cat:'IMAGE'},
{id:'add-page-numbers',name:'Add Page Numbers to PDF',desc:'Add page numbers to PDF pages with simple placement and numbering options.',icon:'✦',cat:'PDF'},
{id:'watermark-pdf',name:'Watermark PDF',desc:'Stamp a text watermark across PDF pages in your browser.',icon:'✦',cat:'PDF'},
{id:'extract-pdf-pages',name:'Extract PDF Pages',desc:'Extract selected pages from a PDF into a new document.',icon:'✦',cat:'PDF'},
{id:'delete-pdf-pages',name:'Delete PDF Pages',desc:'Remove selected pages from a PDF and download the remaining pages.',icon:'✦',cat:'PDF'},
{id:'protect-pdf',name:'Protect PDF with Password',desc:'Encrypt a PDF with an opening password using AES-256 encryption in your browser.',icon:'✦',cat:'PDF'},
{id:'pdf-to-text',name:'PDF to Text',desc:'Extract selectable text from PDF pages in your browser.',icon:'✦',cat:'PDF'},
{id:'ocr-pdf',name:'OCR PDF',desc:'Recognize text in scanned PDF pages using browser-based OCR.',icon:'✦',cat:'PDF'},
{id:'jpg-to-webp',name:'JPG to WebP',desc:'Convert JPG images to the modern WebP format.',icon:'✦',cat:'IMAGE'},
{id:'png-to-webp',name:'PNG to WebP',desc:'Convert PNG images to WebP format.',icon:'✦',cat:'IMAGE'},
{id:'favicon-generator',name:'Favicon Generator',desc:'Create a square favicon image from your uploaded picture.',icon:'✦',cat:'IMAGE'},
{id:'image-watermark',name:'Image Watermark',desc:'Add a text watermark to an image and download the result.',icon:'✦',cat:'IMAGE'},
{id:'heic-to-jpg',name:'HEIC to JPG',desc:'Convert HEIC photos to JPG in your browser when supported.',icon:'✦',cat:'IMAGE'},
{id:'word-counter',name:'Word Counter',desc:'Count words, characters, sentences and paragraphs in your text.',icon:'✦',cat:'OTHER'},
{id:'qr-code-generator',name:'QR Code Generator',desc:'Create a downloadable QR code from text or a web address.',icon:'✦',cat:'OTHER'},
{id:'image-dpi-calculator',name:'Image DPI Calculator',desc:'Estimate print dimensions from image pixels and a selected DPI.',icon:'✦',cat:'OTHER'},
];
const $=s=>document.querySelector(s);let active=null,resultUrl=null;
if($('#year'))$('#year').textContent=new Date().getFullYear();
if($('#tool-search'))$('#tool-search').addEventListener('input',e=>{const q=e.target.value.toLowerCase();document.querySelectorAll('.tool-card').forEach(c=>c.style.display=c.innerText.toLowerCase().includes(q)?'flex':'none')});
function openTool(id){active=tools.find(t=>t.id===id);if(!active)return;$('#modal-category').textContent=active.cat+' TOOL';$('#modal-title').textContent=active.name;$('#modal-desc').textContent=active.desc;$('#status').textContent='Choose your file to begin.';$('#download-result').classList.add('hidden');$('#tool-controls').innerHTML=controlsFor(id);$('#tool-modal').classList.add('show');$('#tool-modal').setAttribute('aria-hidden','false')}
function controlsFor(id){let multiple=['merge-pdf','jpg-to-pdf'].includes(id);let accept=id.includes('pdf')||['merge-pdf','split-pdf','rotate-pdf'].includes(id)?'.pdf,application/pdf': 'image/*';if(id==='jpg-to-pdf')accept='image/jpeg,image/png';if(id==='heic-to-jpg')accept='.heic,image/heic,image/*';if(id==='pdf-to-jpg'||id==='compress-pdf'||id==='split-pdf'||id==='rotate-pdf'||id==='merge-pdf')accept='.pdf,application/pdf';let s=`<div class="field file-drop"><label for="file-input">${multiple?'Choose files':'Choose a file'}</label><input id="file-input" type="file" ${multiple?'multiple':''} accept="${accept}"></div>`;
if(id==='split-pdf')s+=`<div class="field"><label>Pages to extract (e.g. 1-3,5)</label><input id="pages" value="1-1" placeholder="1-3,5"></div>`;
if(id==='rotate-pdf')s+=`<div class="field"><label>Rotation</label><select id="rotation"><option value="90">90° clockwise</option><option value="180">180°</option><option value="270">270° clockwise</option></select></div>`;
if(id==='image-resizer')s+=`<div class="field"><label>New dimensions (pixels)</label><div class="range-row"><input id="width" type="number" min="1" max="10000" value="800" aria-label="Width"><input id="height" type="number" min="1" max="10000" value="600" aria-label="Height"></div><label><input id="keep-ratio" type="checkbox" checked> Keep aspect ratio</label></div>`;
if(id==='image-compressor')s+=`<div class="field"><label>Image quality <span id="quality-label">75%</span></label><input id="quality" type="range" min="10" max="95" value="75"></div>`;
if(id==='image-cropper')s+=`<div class="field"><label>Crop rectangle (pixels from top-left)</label><div class="range-row"><input id="crop-x" type="number" min="0" value="0" placeholder="X"><input id="crop-y" type="number" min="0" value="0" placeholder="Y"></div><div class="range-row"><input id="crop-w" type="number" min="1" value="500" placeholder="Width"><input id="crop-h" type="number" min="1" value="500" placeholder="Height"></div><small>Use the source image's pixel dimensions. Values outside the image will be clipped.</small></div>`;
if(id==='resize-image-to-kb')s+=`<div class="field"><label>Target size in KB</label><input id="target-kb" type="number" min="5" max="10000" value="200"></div>`;

if(id==='add-page-numbers')s+=`<div class="field"><label>Starting number</label><input id="start-number" type="number" min="1" value="1"></div><div class="field"><label>Position</label><select id="number-position"><option value="bottom-center">Bottom center</option><option value="bottom-right">Bottom right</option><option value="bottom-left">Bottom left</option><option value="top-center">Top center</option></select></div>`;
if(id==='watermark-pdf')s+=`<div class="field"><label>Watermark text</label><input id="pdf-watermark" value="CONFIDENTIAL" maxlength="80"></div>`;
if(id==='extract-pdf-pages'||id==='delete-pdf-pages')s+=`<div class="field"><label>${id==='extract-pdf-pages'?'Pages to extract':'Pages to delete'} (e.g. 1-3,5)</label><input id="pages" value="1" placeholder="1-3,5"></div>`;
if(id==='protect-pdf')s+=`<div class="field"><label for="pdf-password">Set an opening password</label><input id="pdf-password" type="password" minlength="8" autocomplete="new-password" placeholder="At least 8 characters" required></div><div class="field"><label for="pdf-password-confirm">Confirm password</label><input id="pdf-password-confirm" type="password" minlength="8" autocomplete="new-password" placeholder="Re-enter password" required></div><p class="small-note">Uses AES-256 PDF encryption in your browser. Keep your password safe: ToolNest cannot recover it.</p>`;
if(id==='pdf-to-text'||id==='ocr-pdf')s+=`<div class="field"><label>Pages (optional, e.g. 1-3). Leave blank for all pages.</label><input id="pages" placeholder="All pages"></div>`;
if(id==='image-watermark')s+=`<div class="field"><label>Watermark text</label><input id="image-watermark-text" value="ToolNest" maxlength="80"></div><div class="field"><label>Opacity</label><input id="image-watermark-opacity" type="range" min="10" max="100" value="45"></div>`;
if(id==='favicon-generator')s+=`<p class="small-note">Use a square image for best results. The output is a 256 × 256 PNG.</p>`;
if(id==='word-counter')s=`<div class="field"><label>Enter or paste your text</label><textarea id="counter-text" rows="8" placeholder="Start typing or paste your text here…"></textarea></div>`;
if(id==='qr-code-generator')s=`<div class="field"><label>Text or URL for your QR code</label><input id="qr-text" placeholder="https://example.com"></div><div class="field"><label>Image size</label><select id="qr-size"><option value="256">256 × 256</option><option value="512" selected>512 × 512</option><option value="1024">1024 × 1024</option></select></div>`;
if(id==='image-dpi-calculator')s+=`<div class="field"><label>Print resolution (DPI)</label><select id="dpi-value"><option>72</option><option>150</option><option selected>300</option><option>600</option></select></div>`;
return s}
if($('#tool-controls'))$('#tool-controls').addEventListener('input',e=>{if(e.target.id==='quality'&&$('#quality-label'))$('#quality-label').textContent=e.target.value+'%'});
if($('#close-modal'))$('#close-modal').onclick=closeModal;if($('#tool-modal'))$('#tool-modal').addEventListener('click',e=>{if(e.target.id==='tool-modal'&&!document.body.classList.contains('tool-page'))closeModal()});
function closeModal(){$('#tool-modal').classList.remove('show');$('#tool-modal').setAttribute('aria-hidden','true');if(resultUrl)URL.revokeObjectURL(resultUrl);resultUrl=null}
$('#run-tool').onclick=async()=>{try{const files=[...($('#file-input')?.files||[])];if(!['word-counter','qr-code-generator'].includes(active.id)&&!files.length)throw Error('Please choose a file first.');
if(active.id==='word-counter'){const t=$('#counter-text').value;const words=(t.trim().match(/\S+/g)||[]).length;const chars=t.length;const sentences=(t.match(/[^.!?]+[.!?]+/g)||[]).length;const paragraphs=t.trim()?t.trim().split(/\n\s*\n/).length:0;$('#status').textContent=`Words: ${words} · Characters: ${chars} · Sentences: ${sentences} · Paragraphs: ${paragraphs}`;return;}$('#run-tool').disabled=true;$('#status').textContent='Working in your browser…';$('#download-result').classList.add('hidden');const out=await processTool(active.id,files);if(resultUrl)URL.revokeObjectURL(resultUrl);resultUrl=URL.createObjectURL(out.blob);const a=$('#download-result');a.href=resultUrl;a.download=out.name;a.textContent='Download '+out.name;a.classList.remove('hidden');$('#status').textContent=out.message||`Done. Output size: ${formatBytes(out.blob.size)}.`;}catch(err){$('#status').textContent=err.message||'Something went wrong. Please try another file.';}finally{$('#run-tool').disabled=false}};
function formatBytes(n){return n<1024?n+' B':(n/1024).toFixed(1)+' KB'}
async function processTool(id,files){
if(['compress-pdf','merge-pdf','split-pdf','rotate-pdf','jpg-to-pdf','add-page-numbers','watermark-pdf','extract-pdf-pages','delete-pdf-pages','pdf-to-text','ocr-pdf'].includes(id)&&!PDFLib)throw Error('PDF library did not load. Check your internet connection and refresh the page.');
if(id==='compress-pdf'){const doc=await PDFLib.PDFDocument.load(await files[0].arrayBuffer());const b=await doc.save({useObjectStreams:true});return{blob:new Blob([b],{type:'application/pdf'}),name:'compressed.pdf',message:`PDF re-saved. Original: ${formatBytes(files[0].size)}. New size: ${formatBytes(b.length)}. Advanced image compression is not included, so the file may not shrink.`}}
if(id==='merge-pdf'){if(files.length<2)throw Error('Choose at least two PDF files.');const out=await PDFLib.PDFDocument.create();for(const f of files){const d=await PDFLib.PDFDocument.load(await f.arrayBuffer());const pages=await out.copyPages(d,d.getPageIndices());pages.forEach(p=>out.addPage(p));}return{blob:new Blob([await out.save()],{type:'application/pdf'}),name:'merged.pdf'}}
if(id==='split-pdf'){const d=await PDFLib.PDFDocument.load(await files[0].arrayBuffer());const total=d.getPageCount(),indices=parsePages($('#pages').value,total);const out=await PDFLib.PDFDocument.create();const pages=await out.copyPages(d,indices);pages.forEach(p=>out.addPage(p));return{blob:new Blob([await out.save()],{type:'application/pdf'}),name:'split-pages.pdf',message:`Extracted ${indices.length} page(s) from ${total}.`}}
if(id==='rotate-pdf'){const d=await PDFLib.PDFDocument.load(await files[0].arrayBuffer()),deg=Number($('#rotation').value);d.getPages().forEach(p=>p.setRotation(PDFLib.degrees((p.getRotation().angle+deg)%360)));return{blob:new Blob([await d.save()],{type:'application/pdf'}),name:'rotated.pdf'}}
if(id==='jpg-to-pdf'){const d=await PDFLib.PDFDocument.create();for(const f of files){const bytes=await f.arrayBuffer();let img;if(f.type==='image/png')img=await d.embedPng(bytes);else if(f.type==='image/jpeg')img=await d.embedJpg(bytes);else throw Error('Use JPG or PNG images.');const page=d.addPage([img.width,img.height]);page.drawImage(img,{x:0,y:0,width:img.width,height:img.height});}return{blob:new Blob([await d.save()],{type:'application/pdf'}),name:'images.pdf'}}

if(id==='protect-pdf'){
  const password=$('#pdf-password').value,confirm=$('#pdf-password-confirm').value;
  if(password.length<8)throw Error('Choose a password with at least 8 characters.');
  if(password!==confirm)throw Error('The passwords do not match.');
  if(!/^%PDF-/.test(new TextDecoder('latin1').decode(new Uint8Array(await files[0].slice(0,5).arrayBuffer()))))throw Error('The selected file does not appear to be a valid PDF.');
  if(!window.crypto||!crypto.subtle)throw Error('Secure browser encryption is unavailable. Use a modern browser on HTTPS.');
  let encryptPDF;try{({encryptPDF}=await import('https://esm.sh/@pdfsmaller/pdf-encrypt@1.2.0?bundle'));}catch(e){throw Error('The PDF encryption engine could not load. Check your internet connection and try again.');}
  const encrypted=await encryptPDF(new Uint8Array(await files[0].arrayBuffer()),password);
  if(!(encrypted instanceof Uint8Array)||encrypted.length<8)throw Error('Encryption did not return a valid PDF. No download was created.');
  return{blob:new Blob([encrypted],{type:'application/pdf'}),name:'protected.pdf',message:'PDF encrypted with AES-256. Keep your password safe; it cannot be recovered by ToolNest.'};
 }
if(['add-page-numbers','watermark-pdf','extract-pdf-pages','delete-pdf-pages'].includes(id)){
 const d=await PDFLib.PDFDocument.load(await files[0].arrayBuffer());const pages=d.getPages(),total=pages.length;
 if(id==='extract-pdf-pages'||id==='delete-pdf-pages'){
  const chosen=parsePages($('#pages').value,total),remove=id==='delete-pdf-pages'?new Set(chosen):new Set(pages.map((_,i)=>i).filter(i=>!chosen.includes(i)));
  if(id==='delete-pdf-pages'&&remove.size>=total)throw Error('You cannot delete every page.');
  const out=await PDFLib.PDFDocument.create();const indices=pages.map((_,i)=>i).filter(i=>!remove.has(i));const copied=await out.copyPages(d,indices);copied.forEach(p=>out.addPage(p));
  const bytes=await out.save();return{blob:new Blob([bytes],{type:'application/pdf'}),name:id==='extract-pdf-pages'?'extracted-pages.pdf':'pages-removed.pdf',message:`Created a PDF with ${indices.length} page(s).`};
 }
 if(id==='add-page-numbers'){
  const start=Math.max(1,Number($('#start-number').value)||1),pos=$('#number-position').value, font=await d.embedFont(PDFLib.StandardFonts.Helvetica);
  pages.forEach((p,i)=>{const {width,height}=p.getSize(),size=11,txt=String(start+i),w=font.widthOfTextAtSize(txt,size);let x=(width-w)/2,y=18;if(pos==='bottom-left')x=24;if(pos==='bottom-right')x=width-w-24;if(pos==='top-center')y=height-24;p.drawText(txt,{x,y,size,font,color:PDFLib.rgb(0.2,0.2,0.2)});});
  const bytes=await d.save();return{blob:new Blob([bytes],{type:'application/pdf'}),name:'numbered.pdf'};
 }
 if(id==='watermark-pdf'){
  const text=$('#pdf-watermark').value.trim();if(!text)throw Error('Enter watermark text.');
  pages.forEach(p=>{const {width,height}=p.getSize();p.drawText(text,{x:width*.18,y:height*.48,size:36,color:PDFLib.rgb(.65,.65,.65),opacity:.28,rotate:PDFLib.degrees(-35)});});
  const bytes=await d.save();return{blob:new Blob([bytes],{type:'application/pdf'}),name:'watermarked.pdf'};
 }
}
if(id==='pdf-to-text'||id==='ocr-pdf'){
 if(!window.pdfjsLib)throw Error('PDF renderer did not load. Refresh and try again.');
 const pdf=await pdfjsLib.getDocument({data:await files[0].arrayBuffer()}).promise;let indices=$('#pages').value.trim()?parsePages($('#pages').value,pdf.numPages):Array.from({length:pdf.numPages},(_,i)=>i);let chunks=[];
 if(id==='pdf-to-text'){for(const i of indices){const page=await pdf.getPage(i+1),content=await page.getTextContent();chunks.push(`--- Page ${i+1} ---\\n`+content.items.map(x=>x.str).join(' '));}}
 else {
  if(!window.Tesseract){await loadScript('https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js');}
  for(const i of indices){const page=await pdf.getPage(i+1),vp=page.getViewport({scale:1.5}),canvas=document.createElement('canvas');canvas.width=vp.width;canvas.height=vp.height;await page.render({canvasContext:canvas.getContext('2d'),viewport:vp}).promise;const result=await Tesseract.recognize(canvas,'eng');chunks.push(`--- Page ${i+1} ---\\n`+result.data.text);}
 }
 return{blob:new Blob([chunks.join('\\n\\n')],{type:'text/plain;charset=utf-8'}),name:id==='ocr-pdf'?'ocr-text.txt':'pdf-text.txt',message:`Extracted text from ${indices.length} page(s).`};
}
if(id==='pdf-to-jpg'){if(!window.pdfjsLib)throw Error('PDF renderer did not load. Refresh and try again.');const pdf=await pdfjsLib.getDocument({data:await files[0].arrayBuffer()}).promise;const Zip=await ensureJSZip();const zip=new Zip();for(let n=1;n<=pdf.numPages;n++){const page=await pdf.getPage(n),vp=page.getViewport({scale:1.5}),canvas=document.createElement('canvas');canvas.width=vp.width;canvas.height=vp.height;await page.render({canvasContext:canvas.getContext('2d'),viewport:vp}).promise;const blob=await new Promise(r=>canvas.toBlob(r,'image/jpeg',.9));zip.file(`page-${n}.jpg`,blob)}const z=await zip.generateAsync({type:'blob'});return{blob:z,name:'pdf-pages.zip',message:`Converted ${pdf.numPages} page(s) into JPG images. Download the ZIP archive.`}}
if(['image-compressor','image-resizer','png-to-jpg','jpg-to-png','image-cropper','resize-image-to-kb','jpg-to-webp','png-to-webp','favicon-generator','image-watermark','heic-to-jpg','image-dpi-calculator'].includes(id)){return await imageTool(id,files[0])}

if(id==='qr-code-generator'){
 const value=$('#qr-text').value.trim();if(!value)throw Error('Enter text or a URL first.');
 if(!window.QRCode)await loadScript('https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js');
 const holder=document.createElement('div');new QRCode(holder,{text:value,width:Number($('#qr-size').value),height:Number($('#qr-size').value),correctLevel:QRCode.CorrectLevel.H});
 await new Promise(r=>setTimeout(r,100));const canvas=holder.querySelector('canvas');if(canvas)return{blob:await canvasBlob(canvas,'image/png'),name:'toolnest-qr-code.png'};
 const image=holder.querySelector('img');if(image){const response=await fetch(image.src);return{blob:await response.blob(),name:'toolnest-qr-code.png'};}throw Error('Could not create the QR code.');
}
throw Error('This tool is not available yet.');
}
function parsePages(s,total){let set=new Set();for(const part of s.split(',')){let p=part.trim();if(!p)continue;if(p.includes('-')){let[a,b]=p.split('-').map(Number);if(!Number.isInteger(a)||!Number.isInteger(b)||a<1||b<a||b>total)throw Error('Invalid page range. Use values between 1 and '+total+'.');for(let i=a;i<=b;i++)set.add(i-1)}else{let n=Number(p);if(!Number.isInteger(n)||n<1||n>total)throw Error('Page number must be between 1 and '+total+'.');set.add(n-1)}}if(!set.size)throw Error('Enter at least one page.');return [...set].sort((a,b)=>a-b)}
async function loadImage(file){return new Promise((resolve,reject)=>{const url=URL.createObjectURL(file),img=new Image();img.onload=()=>{URL.revokeObjectURL(url);resolve(img)};img.onerror=()=>{URL.revokeObjectURL(url);reject(Error('Could not read this image.'))};img.src=url})}
function canvasBlob(canvas,type,q){return new Promise((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(Error('Image export failed.')),type,q))}
async function imageTool(id,file){
 if(id==='image-dpi-calculator'){const img=await loadImage(file),dpi=Number($('#dpi-value').value);return{blob:new Blob([`Image: ${file.name}\nPixels: ${img.width} × ${img.height}\nResolution: ${dpi} DPI\nEstimated print size: ${(img.width/dpi).toFixed(2)} × ${(img.height/dpi).toFixed(2)} inches\nNote: this is a calculation; the original file's embedded DPI metadata is not changed.`],{type:'text/plain'}),name:'image-dpi-report.txt',message:'Calculated print dimensions. This does not alter embedded DPI metadata.'};}
 if(id==='heic-to-jpg'){if(!window.heic2any)await loadScript('https://cdn.jsdelivr.net/npm/heic2any@0.0.4/dist/heic2any.min.js');const converted=await heic2any({blob:file,toType:'image/jpeg',quality:.9});return{blob:Array.isArray(converted)?converted[0]:converted,name:'converted.jpg',message:'Converted HEIC image to JPG.'};}
 const img=await loadImage(file),c=document.createElement('canvas'),ctx=c.getContext('2d');let type='image/png',quality=.9,name='toolnest-image.png';
if(id==='image-resizer'){let w=Math.max(1,Number($('#width').value)),h=Math.max(1,Number($('#height').value));if($('#keep-ratio').checked)h=Math.round(w*img.height/img.width);c.width=w;c.height=h;type=file.type==='image/jpeg'?'image/jpeg':'image/png';name='resized.'+(type==='image/jpeg'?'jpg':'png');}
else if(id==='image-cropper'){let x=Math.max(0,Number($('#crop-x').value)),y=Math.max(0,Number($('#crop-y').value)),w=Math.min(Number($('#crop-w').value),img.width-x),h=Math.min(Number($('#crop-h').value),img.height-y);if(w<=0||h<=0)throw Error('Crop area is outside the image or has invalid dimensions.');c.width=w;c.height=h;ctx.drawImage(img,x,y,w,h,0,0,w,h);return{blob:await canvasBlob(c,'image/png'),name:'cropped.png'}}
else{c.width=(id==='favicon-generator'?256:img.width);c.height=(id==='favicon-generator'?256:img.height);
if(id==='image-watermark'){c.width=img.width;c.height=img.height;ctx.drawImage(img,0,0);const txt=$('#image-watermark-text').value.trim();if(!txt)throw Error('Enter watermark text.');ctx.globalAlpha=Number($('#image-watermark-opacity').value)/100;ctx.fillStyle='#fff';ctx.strokeStyle='#222';ctx.lineWidth=2;ctx.font=`bold ${Math.max(18,Math.round(img.width/18))}px Arial`;ctx.textAlign='right';ctx.textBaseline='bottom';ctx.strokeText(txt,img.width-20,img.height-20);ctx.fillText(txt,img.width-20,img.height-20);ctx.globalAlpha=1;return{blob:await canvasBlob(c,'image/png'),name:'watermarked-image.png'};}
if(id==='jpg-to-webp'||id==='png-to-webp'){type='image/webp';quality=.9;name='converted.webp';}
if(id==='favicon-generator'){type='image/png';name='favicon-256.png';}
if(id==='image-compressor'){type=file.type==='image/png'?'image/png':'image/jpeg';quality=Number($('#quality').value)/100;name='compressed.'+(type==='image/png'?'png':'jpg')}if(id==='png-to-jpg'){type='image/jpeg';quality=.9;name='converted.jpg';ctx.fillStyle='#fff';ctx.fillRect(0,0,c.width,c.height)}if(id==='jpg-to-png'){type='image/png';name='converted.png'}}
ctx.drawImage(img,0,0,c.width,c.height);
if(id==='resize-image-to-kb'){type='image/jpeg';name='resized-to-target.jpg';const target=Number($('#target-kb').value)*1024;if(!target||target<1024)throw Error('Enter a target size of at least 1 KB.');let lo=.05,hi=.95,best=null;for(let i=0;i<9;i++){let q=(lo+hi)/2,b=await canvasBlob(c,'image/jpeg',q);if(!best||Math.abs(b.size-target)<Math.abs(best.size-target))best=b;if(b.size>target)hi=q;else lo=q;}return{blob:best,name,message:`Closest result: ${formatBytes(best.size)}. Exact target size cannot be guaranteed.`}}
return{blob:await canvasBlob(c,type,quality),name}}
async function loadScript(src){return new Promise((resolve,reject)=>{const s=document.createElement('script');s.src=src;s.onload=resolve;s.onerror=()=>reject(Error('A required library could not load. Check your internet connection and retry.'));document.head.appendChild(s);})}
async function ensureJSZip(){if(window.JSZip)return window.JSZip;if(!window.__toolnestZipPromise){window.__toolnestZipPromise=new Promise((resolve,reject)=>{const script=document.createElement('script');script.src='https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js';script.onload=()=>resolve(window.JSZip);script.onerror=()=>reject(Error('ZIP library did not load. Check your internet connection and try again.'));document.head.appendChild(script);});}return window.__toolnestZipPromise;}
