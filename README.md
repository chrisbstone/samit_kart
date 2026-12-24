# Samit Kart

The first visual concept is in `preview/index.html`. It is a standalone HTML mockup
with original SVG artwork showing the intended third-person chase-camera view.
It is not a playable game or a 3D renderer yet.

Open the file in a browser, or serve the preview directory:

```sh
python3 -m http.server 3000 --bind 0.0.0.0 --directory preview
```

The two buttons change the scene's color treatment and cycle fictional Samit
racing excuses. Driving controls and racing logic will be added in the playable
prototype described in AGENTS.md.
