#!/usr/bin/env python3
"""Build a .vsix without vsce (zip + VSIX manifest)."""

from __future__ import annotations

import json
import os
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
MANIFEST = json.loads((ROOT / "package.json").read_text(encoding="utf-8"))

NAME = MANIFEST["name"]
VERSION = MANIFEST["version"]
PUBLISHER = MANIFEST.get("publisher", "local")
OUT = ROOT / f"{NAME}-{VERSION}.vsix"

REQUIRED = [
    "package.json",
    "LICENSE",
    "syntaxes/markdown-cangjie.tmLanguage.json",
]

# Built by `npm run build`; absent in a source-only tree, in which case the
# resulting .vsix provides editor highlighting but no Markdown preview support.
OPTIONAL = [
    "dist/extension.js",
]

CONTENT_TYPES = """<?xml version="1.0" encoding="utf-8"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
<Default Extension="json" ContentType="application/json"/>
<Default Extension="js" ContentType="application/javascript"/>
<Default Extension="md" ContentType="text/markdown"/>
<Default Extension="vsixmanifest" ContentType="text/xml"/>
</Types>
"""

VSIX_MANIFEST = f"""<?xml version="1.0" encoding="utf-8"?>
<PackageManifest Version="2.0.0" xmlns="http://schemas.microsoft.com/developer/vsx-schema/2011">
	<Metadata>
		<Identity Language="en-US" Id="{NAME}" Version="{VERSION}" Publisher="{PUBLISHER}"/>
		<DisplayName>{MANIFEST.get("displayName", NAME)}</DisplayName>
		<Description xml:space="preserve">{MANIFEST.get("description", "")}</Description>
		<Tags>cangjie,markdown</Tags>
		<GalleryFlags>Public</GalleryFlags>
	</Metadata>
	<Installation>
		<InstallationTarget Id="Microsoft.VisualStudio.Code"/>
	</Installation>
	<Dependencies/>
	<Assets>
		<Asset Type="Microsoft.VisualStudio.Code.Manifest" Path="extension/package.json" Addressable="true"/>
	</Assets>
</PackageManifest>
"""


def main() -> None:
    missing = [p for p in REQUIRED if not (ROOT / p).is_file()]
    if missing:
        raise SystemExit(f"Missing files: {', '.join(missing)}")

    include = list(REQUIRED)
    for rel in OPTIONAL:
        if (ROOT / rel).is_file():
            include.append(rel)
        else:
            print(f"warning: {rel} not built; Markdown preview highlighting will be inactive")

    if OUT.exists():
        OUT.unlink()

    with zipfile.ZipFile(OUT, "w", zipfile.ZIP_DEFLATED) as zf:
        zf.writestr("[Content_Types].xml", CONTENT_TYPES)
        zf.writestr("extension.vsixmanifest", VSIX_MANIFEST)
        for rel in include:
            zf.write(ROOT / rel, f"extension/{rel.replace(os.sep, '/')}")

    print(f"Wrote {OUT}")


if __name__ == "__main__":
    main()
