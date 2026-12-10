# Contact sheet of every slide (LibreOffice -> PDF -> PNG grid). LibreOffice has no Morph, so this
# checks the still frames (layout, crops, parking off the edge), not the motion.
#   python3 contact_sheet.py deck.pptx sheet.png [columns]
import glob, os, subprocess, sys, tempfile
from PIL import Image
deck, out = os.path.abspath(sys.argv[1]), sys.argv[2]
cols = int(sys.argv[3]) if len(sys.argv) > 3 else 3
tmp = tempfile.mkdtemp()
subprocess.run(["soffice", "--headless", "--convert-to", "pdf", "--outdir", tmp, deck], check=True, capture_output=True, timeout=300)
pdf = os.path.join(tmp, os.path.splitext(os.path.basename(deck))[0] + ".pdf")
subprocess.run(["pdftoppm", "-r", "50", "-png", pdf, os.path.join(tmp, "s")], check=True, capture_output=True)
files = sorted(glob.glob(os.path.join(tmp, "s-*.png")), key=lambda f: int(f.rsplit("-", 1)[1][:-4]))
ims = [Image.open(f).convert("RGB") for f in files]
w, h = ims[0].size; g = 16; rows = (len(ims) + cols - 1) // cols
sheet = Image.new("RGB", (cols * w + g * (cols - 1), rows * h + g * (rows - 1)), "#9aa095")
for i, im in enumerate(ims):
    sheet.paste(im, ((i % cols) * (w + g), (i // cols) * (h + g)))
sheet.quantize(colors=256, method=Image.Quantize.MEDIANCUT).save(out, optimize=True); print("sheet", out, len(ims), "slides")
