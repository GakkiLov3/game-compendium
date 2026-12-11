---
title: "What happens in a shader"
sidebar:
  order: 6
---

:::note[What this page answers]
Where a pixel's colour comes from, why a normal map is blue, and why a hit flash, a dissolve
and a ground indicator are three different kinds of shader work.

:::

## The pipeline, in one screen

Drawing an object passes through four stages:

```text
vertices ──▶ vertex stage ──▶ rasteriser ──▶ fragment stage ──▶ output merge ──▶ screen
             (once per vertex)  (triangle      (once per pixel)   (depth, blend)
                                  → pixels)
```

1. **Vertex stage**: once per vertex. Moves the vertex from object space into the space the
   camera sees, and passes UVs, normals and world position down the line.
2. **Rasteriser**: fixed function. Works out which pixels each triangle covers, and
   interpolates the passed-down values across the triangle.
3. **Fragment stage**: once per *candidate* pixel. Takes the interpolated values and returns
   a colour (and optionally alpha). This is what you write in Shader Graph, and the
   expensive part.
4. **Output merge**: depth test, blending, writes.

Keep one asymmetry in mind: **the vertex stage runs per vertex, the fragment stage runs per
pixel.** A 5000-vertex model covering half the screen spends almost all its time in the
fragment stage.

## Material, shader, Shader Graph

| Word | What it is | What it stores |
| --- | --- | --- |
| **Material** | An asset: a bag of values | Colours, textures, numbers |
| **Shader** | A program | Instructions |
| **Shader Graph** | An editor for shaders | A graph that compiles into a shader |

A Material has no "look" of its own. It stores values; the shader decides what those values
mean. Two Materials can share one shader and look nothing alike; change a shared Material and
every object using it changes.

## A fragment shader is a function

Strip the ceremony and the fragment stage is this:

```hlsl
float4 frag(Varyings i) : SV_Target
{
    float3 colour = ...;      // everything you compute
    return float4(colour, 1); // what this pixel becomes
}
```

Master Stack, nodes and Blackboard are all ways of writing this function. "What is this
shader doing" is always the same question: takes these inputs, returns what colour.

## Where lighting comes from

A lit shader does not receive a finished colour. It receives the surface's **base colour**
(albedo) and multiplies lighting into it:

```hlsl
float3 N   = normalize(i.normalWS);
float3 L   = normalize(lightDir);
float  ndl = saturate(dot(N, L));

float3 lit = baseColour * ndl * lightColour;
```

`dot(N, L)` is the term from [vectors and the dot product](../../maths/vectors-and-dot-product/):
1 when the surface faces the light, 0 at the terminator, clamped below that. Specular,
ambient and shadows are added **on top of** this line, not swapped in for it.

## Why a normal map is blue

A normal is a direction with components in −1…1; a texture stores colour in 0…1. To put a
direction in a texture, remap it first:

```text
stored value = direction * 0.5 + 0.5
```

A **tangent-space** normal map stores the normal relative to the surface. In that frame:

- `x` runs along the surface (tangent),
- `y` runs across it (bitangent),
- `z` points **straight out of the surface**.

A perfectly flat surface has the normal `(0, 0, 1)` — straight out. Stored as colour that is
`(0.5, 0.5, 1.0)`, the familiar **pale blue-purple**. A flat normal map is almost entirely
that colour; the detail is small deviations around it. When you look at a normal map that
looks like a lilac photograph of stone, you are looking at "which way each point on this
surface faces, relative to flat".

This is also why the shader reads it back with `* 2 - 1`: the texture gives 0…1, the maths
needs −1…1.

## Three effects, three kinds of work

### Hit flash: change a value, not the shader

A hit flash needs no new shader. The shader reads a number, say `_Flash`, and a script moves
it from 0 to 1 and back:

```hlsl
float3 col = lerp(baseColour, float3(1,1,1), _Flash);
// or the cheap full-surface flash:
col += emissionColour * _Flash;
```

`lerp` mixes the colours; the timing belongs to C#, not the shader. This is the general
pattern: **the shader exposes a control, game code drives it**.

### Dissolve: noise, threshold, one cut

A dissolve is a noise texture compared against a moving threshold:

```hlsl
float noise = SAMPLE_TEXTURE2D(_NoiseTex, sampler_NoiseTex, uv).r;
float threshold = _DissolveAmount;          // 0 → 1 during the effect
clip(noise - threshold);                    // discard the fragment, do not blend
```

`clip` (alpha clip) throws the fragment away entirely, so the holes have hard edges and the
object can be cut away piece by piece. It is **not** an alpha fade: a fade turns the whole
object into a translucent ghost, clip makes it disappear in chunks.

### Skill indicator: a transparent decal on the ground

A ground indicator is usually an **unlit, transparent** quad or decal, filled by the distance
from the UV centre:

```hlsl
float d = distance(uv, float2(0.5, 0.5));
float fill = step(d, _Radius);              // use smoothstep for a soft edge
float4 col = _Colour * fill;                // unlit: no dot(N, L) at all
```

Three consequences: it is unlit (deliberately ignoring scene lighting), it does not write
depth (it lies on the ground and must not block it), and it covers a lot of pixels at once.

## What a shader costs

```text
cost ≈ pixels covered × instructions per pixel
```

Three rules follow:

- **Small object, heavy shader**: fine, few pixels.
- **Full-screen effect, trivial shader**: expensive, because "trivial" still multiplies by
  two million pixels.
- **Transparency**: more expensive than it looks. Transparent fragments cannot be culled
  early, and several layers (indicator, dissolve, flash at once) all get drawn. That is
  **overdraw**.

## Check yourself

<details>
<summary>1. A model has 100 triangles but covers the whole screen. Where does the cost come from?</summary>

Almost all from the fragment stage: every pixel on screen runs the per-pixel shader. At this
size the triangle count is irrelevant.

</details>

<details>
<summary>2. Why is the edge of <code>clip(noise - threshold)</code> harder than "alpha times noise"?</summary>

`clip` discards a fragment: draw it fully or not at all, with the noise threshold as the
boundary. Multiplying alpha makes the whole object translucent with soft edges, and rules out
the techniques that only write depth.

</details>

<details>
<summary>3. A normal map looks pale purple. What does that colour encode, and in which space?</summary>

One direction per pixel, remapped from −1…1 into 0…1, in tangent space. `z` points out of the
surface, so a flat normal is `(0.5, 0.5, 1)` — pale purple.

</details>

<details>
<summary>4. Why is a ground indicator unlit?</summary>

Because it is a gameplay signal, not a surface. It must read the same in a dark room and in
sunlight; if it followed scene lighting, the warning would be unreliable.

</details>
