
from PIL import Image
from pathlib import Path

SOURCE = Path("assets/images/portrait")
OUTPUT = Path("assets/images/portrait")

OUTPUT.mkdir(parents=True, exist_ok=True)

EXTENSIONS = {".webp", ".jpg", ".jpeg"}

for file in SOURCE.rglob("*"):
    if file.suffix.lower() not in EXTENSIONS:
        continue

    try:
        img = Image.open(file)

        # Preserve transparency and image details
        output_path = OUTPUT / file.relative_to(SOURCE).with_suffix(".webp")
        output_path.parent.mkdir(parents=True, exist_ok=True)

        # Portraits and banners: high visual quality
   
        if "banner" in str(file).lower():     
            img.save(output_path, "WEBP", quality=95, method=6)
            print("\n banner!")

     # UI screenshots: lossless
        else:
            img.save(output_path, "WEBP", lossless=True, method=6)

        old_size = file.stat().st_size / 1024
        new_size = output_path.stat().st_size / 1024

        print(
            f"{file.name}: "
            f"{old_size:.1f} KB -> {new_size:.1f} KB"
        )

    except Exception as e:
        print(f"Failed: {file.name} | {e}")

print("\nConversion completed!")
