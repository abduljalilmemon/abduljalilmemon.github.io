# Portrait pictures

The living portrait loads `/portrait/<name>.webp` for each name below. Any missing file is skipped, so the
page works with only `rest.webp` and gets richer as you add more. The build checks which files exist
and only requests those (restart `npm run dev` after adding a picture).

## Rules for every picture

- Square **1024 × 1024**, **WebP**, **transparent background** (the alpha channel decides where your head is
  for grabbing and hover; a solid background breaks both).
- Encoded at **quality 80 with lossless alpha**, about 65 KB each (sharp:
  `webp({ quality: 80, alphaQuality: 100, effort: 6, smartSubsample: true })` with `keepIccProfile()`).
  Higher quality roughly doubles the size for skin grain nobody sees at display size; never compress the
  alpha, or grabbing and hover stop matching the head's outline.
- **Pixel-aligned with `rest.webp`**: same framing, head position, size and shoulders. Only the expression,
  eyes or hair colour change.
- Framing: head and shoulders centred; eyes about 45% from the top, nose tip about 54%, mouth about 64%,
  face about 45% of the width.

## Base

| File | Picture |
|---|---|
| rest.webp | neutral face, eyes open looking straight ahead (required; everything else is built on this) |
| half.webp | eyelids half closed, otherwise rest |
| closed.webp | eyes fully closed, relaxed |

## Gaze (eyes only move; face stays neutral)

| File | Eyes look |
|---|---|
| right.webp | right (east) |
| ene.webp | right and slightly up |
| upright.webp | up-right (also used for north-east) |
| nne.webp | up and slightly right |
| up.webp | straight up |
| nnw.webp | up and slightly left |
| wnw.webp | left and slightly up (also used for north-west) |
| left.webp | left (west) |
| wsw.webp | left and slightly down |
| downleft.webp | down-left |
| ssw.webp | down and slightly left |
| down.webp | straight down |
| sse.webp | down and slightly right |
| downright.webp | down-right |
| ese.webp | right and slightly down |

## Expressions

| File | Picture |
|---|---|
| shock.webp | wide eyes, mouth open in surprise |
| ouch.webp | wincing in pain, eyes squeezed |
| scared.webp | frightened, eyebrows up, mouth stretched |
| angry.webp | frowning, brows pulled down |
| scrunch.webp | whole face scrunched up |
| dizzy.webp | dazed, eyes spinning or unfocused |
| deadpan.webp | flat unimpressed stare |
| cry.webp | crying, tears running |
| raised.webp | eyebrows raised, a bit sad and worried |
| laugh.webp | laughing with mouth open |
| grin.webp | big toothy grin |
| smug.webp | smug half smile |
| shy.webp | shy, blushing smile, eyes slightly down |
| kiss.webp | lips puckered for a kiss |
| tongue.webp | tongue sticking out |
| puff.webp | cheeks puffed full of air |
| fish.webp | fish face, cheeks sucked in, lips pursed |
| cross.webp | cross-eyed |
| winkl.webp | winking left eye |
| winkr.webp | winking right eye |
| hearts.webp | heart-shaped eyes, delighted |
| stars.webp | starry eyes, amazed |
| sick.webp | queasy, slightly green |
| wind.webp | hair blown sideways by wind, squinting |
| snore.webp | asleep, mouth open, snoring |
| yawn1.webp | start of a yawn, mouth opening |
| yawn2.webp | yawn half open, eyes narrowing |
| yawn.webp | full yawn, mouth wide, eyes closed |
| yawn4.webp | end of yawn, sleepy eyes, mouth closing |
| whistle1.webp | lips pursed whistling, eyes up and away |
| whistle2.webp | whistling, eyes glancing to the side |
| sneeze1.webp | about to sneeze, nose wrinkled, eyes half shut |
| sneeze2.webp | mid sneeze, eyes shut, face scrunched forward |
| gum1.webp | chewing gum, small bubble starting |
| gum2.webp | bubble gum bubble medium size |
| gum3.webp | big bubble gum bubble in front of the mouth |
| gumpop.webp | bubble gum popped over the face |

## Hair colours (looking straight ahead, neutral face)

| File | Picture |
|---|---|
| pink.webp | same pose with pink hair, looking straight ahead |
| blue.webp | same pose with blue hair, looking straight ahead |
| blonde.webp | same pose with blonde hair, looking straight ahead |
