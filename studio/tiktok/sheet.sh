# contact sheet of every scene: bash tiktok/sheet.sh <video> <dir>
export NODE_PATH=$(npm root -g); D=$2/$1; rm -rf $D; node $(dirname $0)/render.js $1 --sheet $D && ffmpeg -v error -y -pattern_type glob -i "$D/*.jpg" -vf "crop=1080:1060:0:400,scale=400:-1,tile=7x7" -frames:v 1 $2/$1.jpg && ls $D | tr '\n' ' '
