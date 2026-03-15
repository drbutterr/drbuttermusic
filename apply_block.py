from pathlib import Path
path = Path('index.html')
text = path.read_text(encoding='utf-8')
start = text.index('<script src= https://cdn.jsdelivr.net/npm/jsmediatags@3.9.5/dist/jsmediatags.min.js></script>')
end = text.index('</script>', start) + len('</script>')
new_block = Path('new_block.txt').read_text(encoding='utf-8')
path.write_text(text[:start] + new_block + text[end:], encoding='utf-8')
