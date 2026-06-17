import os
from PIL import Image

def find_yellow_button(image_path):
    if not os.path.exists(image_path):
        print(f"File {image_path} does not exist!")
        return
    
    img = Image.open(image_path)
    width, height = img.size
    
    matching_pixels = []
    
    # We look for colors close to #fcca46 (R=252, G=202, B=70)
    for y in range(height):
        for x in range(width):
            r, g, b = img.getpixel((x, y))[:3]
            # Match condition for yellow color
            if r > 220 and 170 < g < 225 and b < 100:
                matching_pixels.append((x, y))
                
    if not matching_pixels:
        print(f"No yellow pixels found in {image_path}!")
        return
        
    min_x = min(p[0] for p in matching_pixels)
    max_x = max(p[0] for p in matching_pixels)
    min_y = min(p[1] for p in matching_pixels)
    max_y = max(p[1] for p in matching_pixels)
    
    center_x = (min_x + max_x) / 2
    center_y = (min_y + max_y) / 2
    
    btn_width = max_x - min_x
    btn_height = max_y - min_y
    
    print(f"=== Image: {image_path} ({width}x{height}) ===")
    print(f"Yellow Button Bounds: X [{min_x}, {max_x}], Y [{min_y}, {max_y}]")
    print(f"Center: X={center_x} ({center_x/width*100:.2f}%), Y={center_y} ({center_y/height*100:.2f}%)")
    print(f"Button Size: W={btn_width} ({btn_width/width*100:.2f}%), H={btn_height} ({btn_height/height*100:.2f}%)")
    print()

find_yellow_button("public/assets/video_last_frame.jpg")
find_yellow_button("public/assets/video_last_frame_mobile.jpg")
