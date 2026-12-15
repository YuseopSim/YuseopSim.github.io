# Project videos

The source videos were supplied by Yuseop Sim in this directory. They remain unchanged locally and are explicitly ignored by Git because each original exceeds 100 MiB. The website uses the smaller browser-ready derivatives below.

| Original | Web derivative | Duration | File size | Poster timestamp |
| --- | --- | --- | --- | --- |
| `Alchemist_Video.mp4` | `alchemist-demo.mp4` | 1:15 | 6,648,685 bytes | 22.5 s |
| `MMRL_Frog.mp4` | `mmrl-frog.mp4` | 1:25 | 7,268,025 bytes | 20 s |
| `MMRL_DT.mp4` | `mmrl-digital-twin.mp4` | 4:12 | 33,384,266 bytes | 200 s |

All derivatives are 1280 x 720 MP4 with H.264 video, AAC audio, and fast-start metadata. They retain the full clip duration and the original audio track as an AAC re-encode. The site uses playback controls, poster images, and `preload="none"` so opening a tab does not download the clips automatically.

## Content and placement

- **Alchemist / FROG demonstration:** The opening slide reads “FROG Demonstration.” Sampled scenes show sensory exchange and sound localization (about 0:08), mobile robot motion (0:15), 3D scanning and reachability (0:23), digital twin target selection (0:30), contact force control (0:45), manufacturing audio reconstruction (0:53), and return after task completion (1:08). The user identifies this as the Alchemist project video. It is featured with the CV's multisensory-avatar and manufacturing-multiverse project and included in the Research video gallery.
- **MMRL overview and digital twin demonstration:** The first approximately 2:40 introduces manufacturing and MMRL. Later scenes show the Field Robotic Operator for Groundwork (FROG), real and virtual manufacturing views, and localization/VR remote control. This full video appears alongside Alchemist in the Research gallery.
- **Standalone FROG clip:** `mmrl-frog.mp4` and its poster are retained, but the standalone card was removed because its demonstration overlaps with the latter part of the full MMRL video.

Descriptions were grounded in sampled video frames using the Video Understanding tool. The 585 MB `MMRL_DT.mp4` source exceeded that tool's 512 MiB input limit; its smaller full-duration derivative was inspected successfully instead. Audio tracks were preserved but not transcribed. The captions on the site describe visible content, without attributing speech or specific personal contributions.

## Reproduce the web assets

Run from the repository root with FFmpeg installed. `-n` prevents overwriting existing files.

```powershell
ffmpeg -hide_banner -loglevel warning -nostdin -n -i video/Alchemist_Video.mp4 -vf scale=-2:720 -c:v libx264 -preset medium -crf 26 -pix_fmt yuv420p -c:a aac -b:a 96k -movflags +faststart video/alchemist-demo.mp4
ffmpeg -hide_banner -loglevel warning -nostdin -n -i video/MMRL_Frog.mp4 -vf scale=-2:720 -c:v libx264 -preset medium -crf 26 -pix_fmt yuv420p -c:a aac -b:a 96k -movflags +faststart video/mmrl-frog.mp4
ffmpeg -hide_banner -loglevel warning -nostdin -n -i video/MMRL_DT.mp4 -vf scale=-2:720 -c:v libx264 -preset medium -crf 26 -pix_fmt yuv420p -c:a aac -b:a 96k -movflags +faststart video/mmrl-digital-twin.mp4

ffmpeg -hide_banner -loglevel warning -nostdin -n -ss 22.5 -i video/Alchemist_Video.mp4 -frames:v 1 -vf scale=-2:720 -q:v 2 -update 1 video/alchemist-poster.jpg
ffmpeg -hide_banner -loglevel warning -nostdin -n -ss 20 -i video/MMRL_Frog.mp4 -frames:v 1 -vf scale=-2:720 -q:v 2 -update 1 video/mmrl-frog-poster.jpg
ffmpeg -hide_banner -loglevel warning -nostdin -n -ss 200 -i video/MMRL_DT.mp4 -frames:v 1 -vf scale=-2:720 -q:v 2 -update 1 video/mmrl-digital-twin-poster.jpg
```
