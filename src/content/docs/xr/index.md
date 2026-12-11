---
title: "XR"
sidebar:
  label: "Overview"
  order: 15
---

XR is not a screen strapped to your face. Many assumptions from flat games stop working:
there is no frame to compose inside, the viewer's head is the camera, and the body is part of
the input. This section covers the three numbers and the few words that make those
differences legible.

## Three numbers behind every XR decision

| Number | Rough value | What it decides |
| --- | --- | --- |
| **IPD** | 58–72 mm per person | Stereo separation. Set it wrong and the world is the wrong size, and the eyes get tired |
| **Motion-to-photon latency** | target under 20 ms | Whether the world feels solid or floaty. If this is bad, everything else is wasted |
| **FOV** | about 100° per eye on a Pico 4 | How much you have to fill, and how much comfort you can buy with peripheral vision |

Scale is a consequence of IPD: the same virtual object at the same distance looks larger or
smaller under different headsets. That is why a VR prototype starts as a human-scale
greybox room, not as art.

## Comfort is a design constraint, not a setting

When what you see and what your inner ear feels disagree, the body protests. Three patterns
follow:

- **Smooth locomotion** slides the world past a stationary body. That is *vection*. Many
  people are fine, some are not, and you cannot tell from the outside.
- **Snap turn** trades smoothness for comfort: rotate in steps, so the visual change is short
  rather than continuous. It is standard, and usually the first thing to add.
- **Acceleration and vertical motion** are the two most likely to cause trouble. Constant
  velocity is tolerable; being pushed, thrown or lifted is not.

Camera shake, head bob and forced camera turns are normal in flat games and usually wrong in
VR.

## Two interaction metaphors

- **Ray**: point from a controller or your gaze at something far away. Good for menus,
  selection and distant actions. Cheap to implement, easy to learn.
- **Grab / direct**: reach out and take something near you. Good for manipulating objects,
  with a solid feel, but it needs correct hand poses and colliders.

Most interaction is these two plus feedback: a highlight, one haptic pulse, a sound. The
feedback is what makes a grab feel like a grab.

## Vocabulary

XR is where English terms bite hardest. Many have no everyday Chinese equivalent and have to
be learned as vocabulary: *presence*, *embodiment*, *vection*. The [glossary](../glossary/)
has an XR section with one-line definitions. Start there, not with a paper.

## Planned pages

| Page | Status | Why it is here |
| --- | --- | --- |
| Scale and the greybox room | planned | Why everything starts at real-world size |
| Quaternions without the maths degree | planned | Why rotation is not three angles, and how to use it anyway |
| Comfort modes compared | planned | Snap turn, teleport, vignette: what each one trades away |
| Spatial audio in a room | planned | Occlusion, distance, and why the audio lab is not decoration |
| The Pico 4 frame budget | planned | What to cut first when the headset cannot keep up |
