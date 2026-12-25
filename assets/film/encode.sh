#!/bin/bash
# Encodes rendered frames into scroll-scrubbable MP4s (a keyframe every 6 frames so seeks are instant).
F="${FFMPEG:-ffmpeg}"; mkdir -p enc
enc(){ "$F" -hide_banner -loglevel error -y -framerate 24 -i "$1/%04d.jpg" -an -vf "$2scale=in_range=pc:out_range=tv:out_color_matrix=bt709,format=yuv420p" -c:v libx264 -threads 3 -preset slow -profile:v high -crf "$3" -g 6 -keyint_min 6 -sc_threshold 0 -bf 0 -aq-mode 3 -x264-params ref=2 -color_range tv -colorspace bt709 -color_primaries bt709 -color_trc bt709 -movflags +faststart "enc/$4"; }
enc fl "" "${CRF:-27}" wide-1080.mp4 & enc fl "scale=1280:-2:flags=lanczos," "${CRF:-27}" wide-720.mp4 & enc fp "" "${CRF:-27}" tall-720.mp4 & wait
