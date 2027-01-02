export interface Sky {
  /** Degrees above the horizon. Negative when the sun is down. */
  altitude: number
  /** Degrees clockwise from north. */
  azimuth: number
  /** CSS custom properties that colour the page and cast its shadows. */
  vars: Record<string, string>
}

/**
 * Where the sun is at a given moment and place, and what that does to the page.
 *
 * The page is a map seen from above, north at the top, so a morning sun in the
 * east throws shadows to the left. `--sx` and `--sy` are the shadow's offset per
 * unit of height.
 *
 * Keep this function self-contained: the root layout also runs its source as an
 * inline script, so that the first paint already has the right colours.
 */
export function skyAt(ms: number, lat: number, lng: number): Sky {
  const rad = Math.PI / 180
  const days = ms / 86400000 - 10957.5

  // Low-precision solar position, good to about a hundredth of a degree.
  const anomaly = (357.529 + 0.98560028 * days) * rad
  const longitude =
    (280.459 +
      0.98564736 * days +
      1.915 * Math.sin(anomaly) +
      0.02 * Math.sin(2 * anomaly)) *
    rad
  const tilt = 23.439 * rad
  const declination = Math.asin(Math.sin(tilt) * Math.sin(longitude))
  const ascension = Math.atan2(
    Math.cos(tilt) * Math.sin(longitude),
    Math.cos(longitude)
  )
  const hourAngle =
    ((18.697374558 + 24.06570982441908 * days) * 15 + lng) * rad - ascension
  const phi = lat * rad
  const altitude =
    Math.asin(
      Math.sin(phi) * Math.sin(declination) +
        Math.cos(phi) * Math.cos(declination) * Math.cos(hourAngle)
    ) / rad
  const azimuth =
    (Math.atan2(
      -Math.sin(hourAngle),
      Math.tan(declination) * Math.cos(phi) -
        Math.sin(phi) * Math.cos(hourAngle)
    ) /
      rad +
      360) %
    360

  // Ground colour by altitude. Mornings are rosier, evenings more orange.
  const evening = azimuth > 180
  const stops: [number, number[]][] = [
    [-14, [22, 28, 84]],
    [-5, [58, 50, 118]],
    [-1, evening ? [238, 122, 92] : [242, 158, 142]],
    [6, evening ? [255, 172, 84] : [255, 200, 150]],
    [12, evening ? [255, 206, 140] : [250, 221, 206]],
    [18, evening ? [240, 216, 224] : [220, 223, 240]],
    [25, [186, 222, 238]],
    [45, [136, 203, 236]],
    [90, [70, 168, 232]],
  ]
  const at = Math.min(Math.max(altitude, -14), 90)
  let i = 1
  while (i < stops.length - 1 && at > stops[i][0]) i++
  let mix = (at - stops[i - 1][0]) / (stops[i][0] - stops[i - 1][0])
  // Dawn and dusk pass through a mid-tone that neither dark nor light text can
  // be read on, so the ground steps over it as the text changes colour.
  const isTwilight = i === 2
  if (isTwilight) mix = mix < 0.5 ? mix * 0.6 : 0.76 + (mix - 0.5) * 0.48
  const isDark = i === 1 || (isTwilight && mix < 0.5)

  const blend = (from: number[], to: number[], t: number) =>
    from.map((c, n) => Math.round(c + (to[n] - c) * t))
  const ground = blend(stops[i - 1][1], stops[i][1], mix)
  const ink = isDark ? [255, 255, 255] : [14, 18, 48]

  // Shadows fade in over the first few degrees, as real ones do.
  const light = Math.min(Math.max((altitude + 0.3) / 7, 0), 1)
  const shade = blend(ground, [14, 18, 48], 0.28 * light)
  const reach =
    altitude > 0 ? Math.min(1 / Math.tan(altitude * rad), 5) : 0

  return {
    altitude,
    azimuth,
    vars: {
      '--ground': `rgb(${ground.join(' ')})`,
      '--ink': `rgb(${ink.join(' ')})`,
      '--shade': `rgb(${shade.join(' ')})`,
      '--light': light.toFixed(3),
      '--sx': (-Math.sin(azimuth * rad) * reach).toFixed(4),
      '--sy': (Math.cos(azimuth * rad) * reach).toFixed(4),
    },
  }
}
