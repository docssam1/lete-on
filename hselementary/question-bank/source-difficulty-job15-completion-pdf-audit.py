"""Independent final PDF checks: pagination, card numbering, font/text bounds and renders."""
from pathlib import Path
import argparse, os, tempfile
import fitz, json, re, hashlib
from PIL import Image, ImageOps, ImageDraw

parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument('output_dir', nargs='?', default=os.environ.get('HSE_AUDIT_OUTPUT', str(Path(tempfile.gettempdir())/'hs52-u2-job15-completion')),
                    help='directory produced by source-difficulty-job15-completion-browser-audit.cjs')
args=parser.parse_args()
root=Path(args.output_dir).resolve()
(root/'tmp'/'pdfs').mkdir(parents=True,exist_ok=True)
report={'failures': [], 'files': {}}
for name, expected in [('hs52-u2-22types-396questions.pdf',99),('hs52-u2-22types-396solutions.pdf',None)]:
    pdf=root/name
    doc=fitz.open(pdf)
    entry={'pages':len(doc),'sha256':hashlib.sha256(pdf.read_bytes()).hexdigest(),'pageSizes':sorted(set((round(p.rect.width,2),round(p.rect.height,2)) for p in doc)),'textChars':0,'clippedSpans':[],'headers':[]}
    if expected is not None and len(doc)!=expected: report['failures'].append(f'{name}: {len(doc)} pages, expected {expected}')
    for i,page in enumerate(doc):
        if abs(page.rect.width-595.28)>1 or abs(page.rect.height-841.89)>1:
            report['failures'].append(f'{name} page{i+1}: notA4')
        text=page.get_text();entry['textChars']+=len(text)
        if not text.strip(): report['failures'].append(f'{name} page{i+1}: empty page')
        if '\ufffd' in text: report['failures'].append(f'{name} page{i+1}: replacement glyph')
        spans=[s for b in page.get_text('dict')['blocks'] if 'lines' in b for line in b['lines'] for s in line['spans']]
        for span in spans:
            box=fitz.Rect(span['bbox'])
            if span['text'].strip() and (box.x0 < -0.2 or box.y0 < -0.2 or box.x1 > page.rect.width+0.2 or box.y1>page.rect.height+0.2):
                entry['clippedSpans'].append({'page':i+1,'text':span['text'],'bbox':list(box)})
        if 'questions' in name:
            # Each PDF page contains exactly the next four numbered headers.
            for number in range(i*4+1,i*4+5):
                hits=[s for s in spans if s['text'].strip()==str(number)]
                # Header boxes are at the two column starts, with an upper/lower row.
                headers=[s for s in hits if (32 < s['bbox'][0] < 65 or 305 < s['bbox'][0] < 345)]
                if not headers: report['failures'].append(f'{name} page{i+1}: header{number} missing')
                entry['headers'].append({'number':number,'page':i+1,'matches':len(headers)})
    if entry['clippedSpans']:report['failures'].append(f'{name}: {len(entry["clippedSpans"])} spans outside page')
    report['files'][name]=entry
    render=root/'tmp'/'pdfs'
    for i in range(len(doc)):
        if 'questions' not in name and i not in [0,1,len(doc)//2,len(doc)-1]: continue
        pix=doc[i].get_pixmap(matrix=fitz.Matrix(.4,.4),alpha=False)
        pix.save(render/(('q' if 'questions' in name else 's')+f'-{i+1:03}.png'))
    if 'questions' in name:
        for start in range(0,len(doc),20):
            sheet=Image.new('RGB',(5*248,4*360),'#cccccc');draw=ImageDraw.Draw(sheet)
            for j in range(start,min(start+20,len(doc))):
                im=Image.open(render/f'q-{j+1:03}.png').convert('RGB')
                x=((j-start)%5)*248;y=((j-start)//5)*360
                sheet.paste(im,(x+5,y+16));draw.text((x+6,y+2),str(j+1),fill='black')
            sheet.save(root/f'questions-contact-{start+1:03}-{min(start+20,len(doc)):03}.png')
    doc.close()
report['passed']=not report['failures']
(root/'pdf-audit.json').write_text(json.dumps(report,ensure_ascii=False,indent=2))
print(json.dumps({'passed':report['passed'],'files':{k:{'pages':v['pages'],'textChars':v['textChars'],'clippedSpans':len(v['clippedSpans'])} for k,v in report['files'].items()},'failures':report['failures']},ensure_ascii=False,indent=2))
if report['failures']:raise SystemExit(1)
