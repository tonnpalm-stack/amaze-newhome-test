# Prototype build sources

Build outputs live at the repo root (Version A) and `b/` (Version B).

## Rebuild
```
# work copy expected at /home/claude/pcsite (copy this src/ folder there)
cd /home/claude/pcsite && python3 build.py        # -> /home/claude/deploy-asis/pointcash (+ ev_flash, sticky, noindex)
python3 variant_pc2.py                            # -> /home/claude/deploy-pc2 (Version B: POINTS+CASH badge)
```
`home_flash.py` made `index-flashred.html` (red homepage Flash Sale, kept aside).

## Publish
Copy deploy-asis -> repo root, deploy-pc2 -> b/ (tar, exclude .netlify, netlify.toml), commit, push.
Note: screenshots/preview images (*.png/*.jpg in this folder) are not kept here; page assets are in the built site.
