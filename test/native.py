"""Independent smoke test for a completed pack. Only the Python standard library is used."""
from io import BytesIO
import json
from pathlib import Path
import plistlib
from xml.etree import ElementTree as ET
from zipfile import ZipFile

root = Path(__file__).resolve().parents[1]
package = json.loads((root / "package.json").read_text())
version = package["version"]
bundle = "Silkleaf-Mac-" + version
roles = json.loads((root / "dist/palette/roles.json").read_text())
ansi = ["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white"]
ansi += ["bright" + name.title() for name in ansi]
mapping = {
    "Background Color": "background.base", "Foreground Color": "text.primary",
    "Cursor Color": "interaction.cursor", "Cursor Text Color": "interaction.onAccent",
    "Bold Color": "text.primary", "Link Color": "status.info",
    "Selected Text Color": "text.primary", "Selection Color": "interaction.selection",
    "Cursor Guide Color": "background.line", "Badge Color": "identity.ribbon",
}
mapping.update({f"Ansi {i} Color": "ansi." + name for i, name in enumerate(ansi)})

with ZipFile(root / "release" / (bundle + ".zip")) as archive:
    assert archive.testzip() is None
    assert len(archive.namelist()) == 9
    def read(path):
        return archive.read(bundle + "/" + path)
    zed = json.loads(read("Zed/silkleaf.json"))
    assert len(zed["themes"]) == 3
    assert read("Silkleaf-Preview.html") == (root / "dist/Silkleaf-Preview.html").read_bytes()
    code_version = json.loads((root / "ports/vscode/manifest.json").read_text())["version"]
    vsix_name = package["silkleaf"]["extension"] + "-" + code_version + ".vsix"
    with ZipFile(BytesIO(read("VS Code/" + vsix_name))) as vsix:
        assert vsix.testzip() is None
        manifest = ET.fromstring(vsix.read("extension.vsixmanifest"))
        ET.fromstring(vsix.read("[Content_Types].xml"))
        ext = json.loads(vsix.read("extension/package.json"))
        identity = manifest.find(".//{*}Identity").attrib
        assert identity["Id"] == ext["name"] and identity["Publisher"] == ext["publisher"]
        assert identity["Version"] == ext["version"] == code_version
        assert len(ext["contributes"]["themes"]) == 3
        for index, variant in enumerate(["glow", "blush", "hush"]):
            name = "Silkleaf " + variant.title()
            spec = ext["contributes"]["themes"][index]
            vs = json.loads(vsix.read("extension/" + spec["path"].removeprefix("./")))
            z = zed["themes"][index]
            assert name == spec["label"] == vs["name"] == z["name"]
            colors = roles[variant]
            assert vs["colors"]["editor.background"] == z["style"]["editor.background"] == colors["background.base"]
            preset = plistlib.loads(read("iTerm2/" + name + ".itermcolors"))
            assert preset.keys() == mapping.keys()
            for key, role in mapping.items():
                item = preset[key]
                assert item["Color Space"] == "sRGB" and item["Alpha Component"] == 1
                rgb = bytes(round(item[c + " Component"] * 255) for c in ["Red", "Green", "Blue"])
                assert "#" + rgb.hex().upper() == colors[role], (name, key)
            for slot in ansi:
                vs_name = "terminal.ansi" + slot[0].upper() + slot[1:]
                z_name = "terminal.ansi." + slot.replace("bright", "bright_").lower()
                assert vs["colors"][vs_name] == z["style"][z_name] == colors["ansi." + slot]
            print(name, "OK • VSIX, Zed and all 26 iTerm2 colors")
