"""Export the Astro build as a double-click preview with no local server."""
import os
import re
import shutil
from pathlib import Path
root = Path(__file__).resolve().parents[1]
dist = root / 'dist'
output = root / 'preview'
assert (dist / 'index.html').is_file(), 'Build Astro before exporting.'
output.mkdir(exist_ok=True)
portrait = 'tony-retrato-transparente.png'
shutil.copyfile(dist / portrait, output / portrait)
for assets in ('cases','fonts','concepts'):
    shutil.copytree(dist / assets, output / assets, dirs_exist_ok=True)
for file in dist.rglob('*.html'):
    out = (output / file.relative_to(dist)).with_suffix('.html')
    out.parent.mkdir(parents=True, exist_ok=True)
    source = file.read_text(encoding='utf-8')
    def css(m):
        return '<style>'+ (dist/m.group(1)).read_text(encoding='utf-8') +'</style>'
    source = re.sub(r'<link rel="stylesheet" href="/([^"]+)">', css, source)
    def js(m):
        script = dist / m.group(1)
        body = script.read_text(encoding='utf-8')
        wrapper = re.fullmatch(r'import"\./([^"]+)";\s*',body)
        assert wrapper, f'Unknown entry module {script.name}'
        return '<script type="module">'+ (script.parent/wrapper.group(1)).read_text(encoding='utf-8') +'</script>'
    source = re.sub(r'<script type="module" src="/([^"]+)"></script>', js, source)
    def link(m):
        attr, target, fragment = m.groups()
        internal = target.lstrip('/')
        if not internal or internal.endswith('/'):
            internal += 'index.html'
        remote = output / internal
        if internal != portrait:
            assert (dist/internal).is_file(), internal
        return attr+'="'+Path(os.path.relpath(remote,out.parent)).as_posix()+(fragment or '')+'"'
    source = re.sub(r'url\([\"\']?(/fonts/[^\"\')]+)[\"\']?\)', lambda m: 'url('+Path(os.path.relpath(output / m.group(1).lstrip('/'),out.parent)).as_posix()+')',source)
    source = re.sub(r'(href|src)="(/[^"#]*)(#[^"]*)?"',link,source)
    assert not re.search(r'(href|src)="/',source)
    out.write_text(source,encoding='utf-8')
assert len(list(output.rglob('*.html')))==9
