"""Check release downloads with Python's independent ZIP, plist and XML readers."""
from hashlib import sha256
import json
from pathlib import Path
import plistlib
import xml.etree.ElementTree as ET
from zipfile import ZipFile

root = Path(__file__).resolve().parents[1]
version = json.loads((root / 'package.json').read_text())['version']
dist = root / 'dist'
out = root / 'release' / ('v' + version)


def read(name):
    return (out / name).read_bytes()


expected = {'Silkleaf-Mac.zip', 'Silkleaf-All.zip', 'Silkleaf-Preview.html', 'Silkleaf.tokens.json'}
assert read('Silkleaf-Mac.zip') == (root / 'release' / f'Silkleaf-Mac-{version}.zip').read_bytes()
assert read('Silkleaf-Preview.html') == (dist / 'Silkleaf-Preview.html').read_bytes()
assert read('Silkleaf.tokens.json') == (root / 'tokens/silkleaf.tokens.json').read_bytes()

with ZipFile(out / 'Silkleaf-All.zip') as all_apps:
    assert all_apps.testzip() is None
    members = {'START-HERE.txt'}
    for manifest in sorted((root / 'ports').glob('*/manifest.json')):
        port = manifest.parent.name
        info = json.loads(manifest.read_text())
        if info['status'] == 'draft':
            continue
        name = 'silkleaf.vsix' if port == 'vscode' else 'Silkleaf-' + info['name'].replace(' ', '') + '.zip'
        expected.add(name)
        members.add(name)
        assert all_apps.read(name) == read(name)
        ET.parse(manifest.parent / 'preview.svg')
        with ZipFile(out / name) as archive:
            paths = archive.namelist()
            assert archive.testzip() is None and len(paths) == len(set(paths))
            assert all(not p.startswith('/') and '..' not in p.split('/') for p in paths)
            if port == 'vscode':
                assert read(name) == (dist / port / ('silkleaf-' + info['version'] + '.vsix')).read_bytes()
                assert json.loads(archive.read('extension/package.json'))['version'] == info['version']
            elif port == 'zed':
                files = ['LICENSE', 'extension.toml', 'themes/silkleaf.json']
                assert len(paths) == len(files)
                for f in files:
                    assert archive.read('silkleaf-theme/' + f) == (root / 'packages/zed' / f).read_bytes()
                assert archive.read('silkleaf-theme/themes/silkleaf.json') == (dist / port / 'silkleaf.json').read_bytes()
            else:
                if port == 'iterm2':
                    names = ['Silkleaf ' + v + '.itermcolors' for v in ['Glow','Blush','Hush']]
                    assert sorted(names) == sorted(paths)
                    for f in names:
                        assert len(plistlib.loads(archive.read(f))) == 26
                else:
                    suffix = next(manifest.parent.glob('theme.*')).name[5:]
                    names = ['silkleaf-' + v + suffix for v in ['glow','blush','hush']]
                    assert len(paths) == 4 and 'README.md' in paths
                    assert b'(preview.svg)' not in archive.read('README.md')
                for f in names:
                    path = info['folder'] + '/' + f if 'folder' in info else f
                    assert archive.read(path) == (dist / port / f).read_bytes()
        print('OK', name)
    assert sorted(all_apps.namelist()) == sorted(members)

lines = read('SHA256SUMS.txt').decode().splitlines()
assert sorted(lines) == sorted(sha256(read(n)).hexdigest() + '  ' + n for n in expected)
print('Verified', len(expected), 'checksums and the collection contents')
