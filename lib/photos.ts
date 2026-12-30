// Curated architecture + portrait photography, mapped to the site's photo slots.
// Slot keys come from the original design's data-photo-slot attributes.
const ARCH = (id: string, w = 1600) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=88`
const PORTRAIT = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=900&q=86`

const RESIDENCE = ARCH('1600585154340-be6161a56a0c')
const PLASTER = ARCH('1600566753190-17f0baa2a6c3')
const BASALT = ARCH('1600573472550-8090b5e0745e')
const SANDSTONE = ARCH('1511818966892-d7d671e672a2')
const CONCRETE = ARCH('1487958449943-2429e8be8625')
const VILLA = ARCH('1494526585095-c41746248156')
const STUDIO = ARCH('1497366754035-f200968a6e72')
const PAVILION = ARCH('1449844908441-8829872d2607')
const GALLERY = ARCH('1524758631624-e2822e304c36')
const LOUNGE = ARCH('1600210492486-724fe5c67fb0')
const CORRIDOR = ARCH('1600607687920-4e2a09cf159d')
const WORKTABLE = ARCH('1497366811353-6870744d04b2')
const LIVING = ARCH('1600607687939-ce8a6c25118c')

export const photos: Record<string, string> = {
  // Home — hero
  'minimalist-travertine-and-warm-concrete-villa-exterior-in-go': RESIDENCE,
  'minimalist-limestone-staircase-and-teakwood-louvers-casting-': BASALT,
  // Home — studio
  'warm-timber-lined-architectural-corridor-with-diffused-dayli': CORRIDOR,
  'serene-boutique-studio-lounge-with-oak-wall-paneling-and-tra': LOUNGE,
  // Home — selected works
  'minimalist-white-plaster-residence-with-recessed-geometric-w': PLASTER,
  'cantilevered-grey-basalt-stone-architectural-volume-over-sha': BASALT,
  'warm-sandstone-monolith-with-deep-recessed-geometric-portal': SANDSTONE,
  'board-formed-concrete-architectural-corner-overhang-with-dee': CONCRETE,
  'contemporary-villa-with-horizontal-concrete-roof-plane-and-s': VILLA,
  'contemporary-commercial-studio-facade-in-warm-limestone-and-': STUDIO,
  // Home — contact panel
  'double-height-minimalist-living-space-with-floor-to-ceiling-': LIVING,
  // Works page
  'the-residence': RESIDENCE,
  'the-courtyard-house': PLASTER,
  'the-urban-space': SANDSTONE,
  'the-stone-residence': CONCRETE,
  'the-contemporary-villa': VILLA,
  'the-commercial-studio': STUDIO,
  'the-courtyard-pavilion': PAVILION,
  'the-deccan-gallery': GALLERY,
  // Team page
  's2d-architects-studio-worktable-with-physical-models-and-dra': WORKTABLE,
  // Portraits (shared across Home, Team, Testimonials)
  'ar-siddharth-reddy': PORTRAIT('1500648767791-00dcc994a43e'),
  'ar-divya-sharma': PORTRAIT('1494790108377-be9c29b29330'),
  'ar-karthik-varma': PORTRAIT('1507003211169-0a1dd7228f2d'),
  'ar-meera-nair': PORTRAIT('1534528741775-53994a69daeb'),
  'ar-pranav-kulkarni': PORTRAIT('1506794778202-cad84cf45f1d'),
  'ar-ananya-deshmukh': PORTRAIT('1438761681033-6461ffad8d80'),
}
