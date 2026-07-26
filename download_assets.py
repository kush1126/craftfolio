import os
import urllib.request

base_url = "https://raw.githubusercontent.com/InventivetalentDev/minecraft-assets/1.20.1/assets/minecraft/textures"
output_dir = r"c:\Users\Kush Maurya\OneDrive\Desktop\craftfolio\public\minecraft"

os.makedirs(output_dir, exist_ok=True)

# Assets to download
assets = {
    # Block breaking stages
    "destroy_stage_0.png": f"{base_url}/block/destroy_stage_0.png",
    "destroy_stage_1.png": f"{base_url}/block/destroy_stage_1.png",
    "destroy_stage_2.png": f"{base_url}/block/destroy_stage_2.png",
    "destroy_stage_3.png": f"{base_url}/block/destroy_stage_3.png",
    "destroy_stage_4.png": f"{base_url}/block/destroy_stage_4.png",
    "destroy_stage_5.png": f"{base_url}/block/destroy_stage_5.png",
    "destroy_stage_6.png": f"{base_url}/block/destroy_stage_6.png",
    "destroy_stage_7.png": f"{base_url}/block/destroy_stage_7.png",
    "destroy_stage_8.png": f"{base_url}/block/destroy_stage_8.png",
    "destroy_stage_9.png": f"{base_url}/block/destroy_stage_9.png",
    
    # Pickaxes
    "wooden_pickaxe.png": f"{base_url}/item/wooden_pickaxe.png",
    "stone_pickaxe.png": f"{base_url}/item/stone_pickaxe.png",
    "iron_pickaxe.png": f"{base_url}/item/iron_pickaxe.png",
    "golden_pickaxe.png": f"{base_url}/item/golden_pickaxe.png",
    "diamond_pickaxe.png": f"{base_url}/item/diamond_pickaxe.png",
}

for filename, url in assets.items():
    out_path = os.path.join(output_dir, filename)
    if not os.path.exists(out_path):
        try:
            print(f"Downloading {filename}...")
            urllib.request.urlretrieve(url, out_path)
        except Exception as e:
            print(f"Failed to download {filename}: {e}")
    else:
        print(f"Already have {filename}")

print("Done downloading assets.")
