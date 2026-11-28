# Assets

Drop files in, no code change needed.

| Slot | Path | Spec |
|---|---|---|
| Project logos | `logos/<slug>.png` | Pulled from https://logos-ec2-va.apache.org/res/<slug>/default.png. 24 projects, shown in the scrolling wall |
| Hero | `images/hero.jpg` | 4:5, students collaborating |
| Programs | `images/gsoc.jpg`, `mentoring.jpg`, `conference.jpg` | 16:9 |
| Stories | `images/story-1.jpg` .. `story-3.jpg` | 4:3 |

Hero, program and story slots are `.ph` blocks in `index.html`. Swap the inner
`<div>` for `<img src="..." alt="...">`. To add a logo, save it and add a tile to a `.marquee` track (twice: once plain, once `aria-hidden`).

Project logos are ASF trademarks: follow https://www.apache.org/foundation/marks/
and get permission for student photos.
