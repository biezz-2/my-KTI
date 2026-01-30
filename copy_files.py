
import os
import shutil
import glob

# Source directory
SRC_DIR = "/home/biezz/Documents/project/website/tugas KTI/ke 3/upload"
PROJECT_ROOT = "/home/biezz/Documents/project/website/tugas KTI/ke 3"

# Destination directories
PUBLIC_IMAGES = os.path.join(PROJECT_ROOT, "public/images")
PUBLIC_DOCS = os.path.join(PROJECT_ROOT, "public/uploads")

# Ensure directories exist
os.makedirs(PUBLIC_IMAGES, exist_ok=True)
os.makedirs(PUBLIC_DOCS, exist_ok=True)

# Image mapping (specific renames)
image_map = {
    "NotebookLM Mind Map.png": "mind-map-notebooklm.png",
    "unnamed.png": "diagram-unnamed.png",
    "pasted_image_1769777492006.png": "screenshot-1.png"
}

# Process all files in SRC_DIR
for filename in os.listdir(SRC_DIR):
    src_path = os.path.join(SRC_DIR, filename)

    if os.path.isdir(src_path):
        continue

    # Clean filename: replace spaces with underscores, remove special chars if needed
    clean_name = filename.replace(" ", "_").replace("(", "").replace(")", "").replace("&", "and")
    if len(clean_name) > 50:
        # Truncate very long filenames but keep extension
        name_part, ext = os.path.splitext(clean_name)
        clean_name = name_part[:50] + ext

    if filename.lower().endswith(('.png', '.jpg', '.jpeg')):
        # Check specific mapping first
        if filename in image_map:
            dest_name = image_map[filename]
        else:
            dest_name = clean_name
        
        dest_path = os.path.join(PUBLIC_IMAGES, dest_name)
        shutil.copy2(src_path, dest_path)
        print(f"Copied Image: {filename} -> {dest_name}")

    elif filename.lower().endswith(('.docx', '.pdf', '.xlsx')):
        dest_path = os.path.join(PUBLIC_DOCS, clean_name)
        shutil.copy2(src_path, dest_path)
        print(f"Copied Doc: {filename} -> {clean_name}")

print("File copy operation completed.")
