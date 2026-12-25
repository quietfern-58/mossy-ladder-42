# Stick-figure scene renderer

A small 2D stick-figure animation engine. A scene is described in one JSON file (characters, props, camera, and what happens on each beat). The engine draws it as SVG in a browser and renders it frame by frame to a vertical 1080x1920, 30 fps MP4 without sound.

## Render scenes

1. Put the scene files in `sheets/`, for example `sheets/example.json`.
2. Open **Actions → Render scenes → Run workflow** and type the file names without `.json`, separated by spaces.
3. Download the artifacts when they finish. Each holds the MP4, a small AV1 version of it (`_av1.mp4`) and a check report, and is deleted after one day.

The workflow only runs when someone starts it. Each scene is its own job, with a 15-minute limit, and one failed scene does not stop the others. A render that hangs or fails is stopped and tried once more. Several runs may go at the same time: a new run uses only the places that earlier runs leave free, at most 12 jobs in all.

| Input | Meaning |
|---|---|
| `sheets` | scene names, separated by spaces |
| `at_once` | how many jobs may run at the same time, 1 to 15 (normally 12) |
| `workers` | browser processes per job; several numbers (`3 4 5`) render the scene once with each, to compare speed |
| `seconds` | render only the first N seconds, as a quick test |

## Still pictures

**Actions → Still pictures** makes PNG stills at chosen times instead of a video, in about a minute. `jobs` is a list such as `[{"sheet": "example", "times": "0.5,3.2,f410,every:0.5"}]`: seconds, frames (`f410`, `f100-f120`) or steps (`every:0.5`, `every:0.5:10-20`). Scenes in `stills/` are drafts: they can only be used here, the render workflow does not read them. `heads` = 1 also lists heads and names that leave the picture. `look` = 1 checks the scene before a render: frames where nothing moves, heads and names that leave the picture, and brightness that jumps off the beat.

## On your own machine

Needs Node 22.19 or later and ffmpeg.

    npm ci
    npx hyperframes browser ensure
    node studio/tools/validate.mjs --sheet sheets/example.json
    node studio/tools/build_short.mjs sheets/example.json --render --no-gpu --output out/example.mp4
    node studio/tools/check.mjs out/example.mp4 --sheet sheets/example.json
    node studio/tools/upload.mjs out/example.mp4      # the AV1 version; needs an ffmpeg with SVT-AV1

`--snapshot 0,5,12` instead of `--render` makes still pictures at those seconds.

## What is in here

| Folder | Contents |
|---|---|
| `sheets/` | scene files |
| `studio/template/` | the engine and page |
| `studio/tools/` | validate, build, check, AV1 version |
| `assets/shared/` | character rigs, poses, sets, effects |
| `assets/ch1_money/`, `assets/ch2_focus/` | extra props and characters for two scene families |

The JavaScript is generated from a private working copy with the comments removed.

## Third-party parts

- [HyperFrames](https://www.npmjs.com/package/hyperframes) (Apache-2.0) renders the page. Installed by `npm ci`.
- [GSAP](https://gsap.com/standard-license) (GreenSock standard licence) runs the timeline. Installed by `npm ci`.
- Inter (SIL Open Font License 1.1), in `studio/template/fonts/` with its licence.
