// The records you can put on the mock player. Each record is one audio file of the
// whole album; sides and tracks are time ranges inside it (from the album timestamps).
// lyricsId is an LRCLIB id, or null when no synced lyrics exist; lyricsOffset (s) nudges a track's lyrics if they drift.

// Absolute, because a relative url() in a CSS variable resolves against the stylesheet, not the page.
const asset = (path) => new URL(path, globalThis.document?.baseURI ?? 'http://localhost/').href
const sec = (mmss) => {
  const [m, s] = mmss.split(':')
  return +m * 60 + +s
}

/** Expand [side, title, start, lyricsId] rows into tracks + sides with start/end seconds. */
export function build({ tracks: rows, length, ...record }) {
  const tracks = rows.map(([side, title, at, lyricsId]) => ({ side, title, start: sec(at), lyricsId, lyricsOffset: 0 }))
  tracks.forEach((t, i) => (t.end = tracks[i + 1]?.start ?? sec(length)))
  const sides = [...new Set(tracks.map((t) => t.side))].map((name, i) => {
    const on = tracks.filter((t) => t.side === name)
    return { name, disc: Math.floor(i / 2) + 1, start: on[0].start, end: on.at(-1).end, first: tracks.indexOf(on[0]), last: tracks.indexOf(on.at(-1)) }
  })
  return { ...record, tracks, sides }
}

export const records = [
  {
    title: 'The Wake',
    artist: 'Josh Woodward',
    license: { name: 'CC BY 3.0', url: 'https://creativecommons.org/licenses/by/3.0/' },
    source: 'https://freemusicarchive.org/music/Josh_Woodward/The_Wake_1790/',
    size: 12, // inches: double LP
    color: '#a2321f', // dominant artwork color (rust red): drives the UI accent
    src: asset('audio/the-wake.m4a'),
    artwork: asset('art/the-wake.jpg'),
    length: '46:57.2',
    tracks: [
      ['A', 'I Will Not Let You Let Me Down', '0:00', 8705683],
      ['A', 'This Is Everything', '3:01.9', 8522890],
      ['A', 'Hollow Grove', '6:28.6', 10481854],
      ['B', 'Crazy Glue', '10:23.6', 8522912],
      ['B', 'Lafayette', '13:08.1', 10481866],
      ['B', 'Oh Mallory', '18:11.9', null],
      ['C', 'Invisible Light', '21:28', 25893177],
      ['C', 'Water in the Creek', '25:38.9', 10481919],
      ['C', 'Little Tomcat', '28:42.8', 10481872],
      ['D', 'Golden Sunrise', '32:00.4', 10481851],
      ['D', 'The Gloaming', '36:12.1', null],
      ['D', 'Gemini', '39:16.1', 8522940],
      ['D', 'Epilogue', '43:27.6', 10481843],
    ],
  },
  {
    title: 'Crawford Street',
    artist: 'Josh Woodward',
    license: { name: 'CC BY 4.0', url: 'https://creativecommons.org/licenses/by/4.0/' },
    source: 'https://freemusicarchive.org/music/Josh_Woodward/Crawford_Street/',
    size: 12,
    color: '#b8a800', // the yellow of the title; the photo itself is black and white
    src: asset('audio/crawford-street.m4a'),
    artwork: asset('art/crawford-street.jpg'),
    length: '43:26.1',
    tracks: [
      ['A', 'Fight the Sea', '0:00', 10481846],
      ['A', 'Cherry', '4:36.9', 10481829],
      ['A', 'Big Disco Ball', '8:48.1', 2509935],
      ['A', 'The Pawnbroker’s Stepdaughter', '12:44', 8523466],
      ['A', 'The Spirit World', '16:50.2', 8706196],
      ['A', 'Shower Scene', '20:39.6', 8523483],
      ['B', 'Swimming to Cambodia', '22:50.2', 10481897],
      ['B', 'Twelve Monkeys', '26:29.8', 10481910],
      ['B', 'Hey Ruth', '29:43.3', 10481855],
      ['B', 'Sundown', '33:03.7', 10481895],
      ['B', 'Frannie', '37:19.2', 10481849],
      ['B', 'Waiting Takes Time', '40:21.3', 8523556],
    ],
  },
].map(build)

/**
 * A sensor on the platter measures the disc's size, and size tells the speed it was cut for:
 * a 12-inch LP plays at 33⅓ RPM, a 7-inch single at 45. Returns a MODES id.
 */
export const speedFor = (record) => (record.size === 7 ? '45' : '33')
export const discLabel = (record) => (record.size === 7 ? '7″ single' : '12″ LP')

/** Index of the track playing at `time` (seconds into the record's audio file). */
export const trackAt = (record, time) => {
  let i = 0
  while (i + 1 < record.tracks.length && record.tracks[i + 1].start <= time) i++
  return i
}
