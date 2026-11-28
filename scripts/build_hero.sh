#!/bin/zsh
# Hero montage from free Pexels clips (Pexels licence: free use, no attribution needed).
# Sources (1280×720 files) — download into research/stage/pex first:
#   10294767 man cutting pipe with angle grinder   https://www.pexels.com/video/10294767/
#   8853518  person mounting pipes together        https://www.pexels.com/video/8853518/
#   7584762  person doing plumbing under a sink    https://www.pexels.com/video/7584762/
#   8853519  man sawing a steel pipe               https://www.pexels.com/video/8853519/
#   9890450  plumber fixing a faucet               https://www.pexels.com/video/9890450/
# 5 clips × 4.5 s, 0.8 s crossfades → 19.3 s. Scene cut times live in src/components/home/Hero.tsx (CUTS).
cd "$(dirname "$0")/../research/stage/pex" || exit 1
FF=$(~/Desktop/nudes/research/.venv/bin/python -I -c "import imageio_ffmpeg;print(imageio_ffmpeg.get_ffmpeg_exe())")
OUT=../../../public/media
build() { W=$1; H=$2; CRF=$3; DST=$4
  local S="scale=${W}:${H}:flags=lanczos,fps=25,setsar=1,format=yuv420p"
  $FF -loglevel error -y \
    -ss 2 -t 4.5 -i 10294767.mp4 -ss 1 -t 4.5 -i 8853518.mp4 -ss 2 -t 4.5 -i 7584762.mp4 -ss 1 -t 4.5 -i 8853519.mp4 -ss 3 -t 4.5 -i 9890450.mp4 \
    -filter_complex "[0:v]$S[a];[1:v]$S[b];[2:v]$S[c];[3:v]$S[d];[4:v]$S[e];\
[a][b]xfade=transition=fade:duration=0.8:offset=3.7[ab];[ab][c]xfade=transition=fade:duration=0.8:offset=7.4[abc];\
[abc][d]xfade=transition=fade:duration=0.8:offset=11.1[abcd];[abcd][e]xfade=transition=fade:duration=0.8:offset=14.8[v];\
[v]eq=saturation=0.5:contrast=1.08:brightness=-0.06:gamma=0.92,colorbalance=rs=-0.06:gs=-0.02:bs=0.12:rm=-0.05:gm=-0.01:bm=0.09:rh=-0.03:bh=0.05,vignette=PI/5[out]" \
    -map "[out]" -an -c:v libx264 -profile:v high -preset slow -crf $CRF -pix_fmt yuv420p -movflags +faststart $DST
}
build 1280 720 27 $OUT/hero-site.mp4
build 854 480 28 $OUT/hero-site-sm.mp4
