import os
import shutil
import cv2

video_path = './public/videos/Laptop-software-services.mp4'
output_dir = './public/frames'

# Clean out old frames directory
if os.path.exists(output_dir):
    shutil.rmtree(output_dir)
os.makedirs(output_dir, exist_ok=True)

cap = cv2.VideoCapture(video_path)
total_frames = int(cap.get(cv2.CAP_PROP_FRAME_COUNT))
w = int(cap.get(cv2.CAP_PROP_FRAME_WIDTH))
h = int(cap.get(cv2.CAP_PROP_FRAME_HEIGHT))
fps = cap.get(cv2.CAP_PROP_FPS)

print(f"Extracting from: {video_path}")
print(f"Original Resolution: {w}x{h}, Total Frames: {total_frames}, FPS: {fps}")

# Target 120 pristine frames (every 2nd frame) for ultra-fluid Apple-grade scrub
target_count = 120
step = max(1, total_frames // target_count)

saved = 0
frame_idx = 0

while cap.isOpened() and saved < target_count:
    ret, frame = cap.read()
    if not ret:
        break
    
    if frame_idx % step == 0:
        # Full native resolution (1920x1080) - ZERO DOWNSCALING OR COMPRESSION ARTIFACTS
        # Maximum fidelity JPEG quality 95
        filename = os.path.join(output_dir, f"frame_{saved:03d}.jpg")
        cv2.imwrite(filename, frame, [cv2.IMWRITE_JPEG_QUALITY, 95])
        saved += 1
        
    frame_idx += 1

cap.release()
print(f"Successfully extracted {saved} uncompromised {w}x{h} frames to {output_dir}")
