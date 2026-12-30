import { useMemo, useState } from "react";
import {
  Armchair,
  ArrowRight,
  BookOpen,
  Camera,
  Cat,
  Coffee,
  Compass,
  CupSoda,
  Flower2,
  Frame,
  Globe2,
  Heart,
  LampDesk,
  Leaf,
  Lightbulb,
  Moon,
  MoonStar,
  Sparkles,
  Sprout,
  Star,
  Sun,
  WandSparkles,
  type LucideIcon,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

type Room = "bedroom" | "study" | "kitchen" | "garden" | "memory" | "character";
type Category = "furniture" | "garden" | "decor" | "plant" | "accessory";
type Tone = "sage" | "blush" | "lavender" | "butter" | "sky" | "peach";

type Gift = {
  key: string;
  name: string;
  description: string;
  room: Room;
  category: Category;
  requiredStars: number;
  icon: string;
  accent: string;
  tone: Tone;
};

const gifts: Gift[] = [
  {
    key: "little-bed",
    name: "Cloud-soft bed",
    description: "A cozy place for slow mornings and proper rest.",
    room: "bedroom",
    category: "furniture",
    requiredStars: 0,
    icon: "moon",
    accent: "heart",
    tone: "blush",
  },
  {
    key: "little-desk",
    name: "Curiosity desk",
    description: "A small wooden desk for learning and making.",
    room: "study",
    category: "furniture",
    requiredStars: 0,
    icon: "book",
    accent: "sparkles",
    tone: "sage",
  },
  {
    key: "little-table",
    name: "Kitchen table",
    description: "A round table for warm drinks and tiny ideas.",
    room: "kitchen",
    category: "furniture",
    requiredStars: 0,
    icon: "cup",
    accent: "heart",
    tone: "butter",
  },
  {
    key: "garden-patch",
    name: "First garden patch",
    description: "A little soil bed waiting for something green.",
    room: "garden",
    category: "garden",
    requiredStars: 0,
    icon: "sprout",
    accent: "leaf",
    tone: "sage",
  },
  {
    key: "memory-frame",
    name: "First memory frame",
    description: "An empty frame for a moment worth keeping.",
    room: "memory",
    category: "decor",
    requiredStars: 0,
    icon: "frame",
    accent: "heart",
    tone: "lavender",
  },
  {
    key: "bookshelf",
    name: "Storybook shelf",
    description: "A full shelf for every new thing you learn.",
    room: "study",
    category: "furniture",
    requiredStars: 10,
    icon: "book",
    accent: "star",
    tone: "peach",
  },
  {
    key: "reading-lamp",
    name: "Firefly reading lamp",
    description: "A warm pool of light for evening chapters.",
    room: "study",
    category: "decor",
    requiredStars: 20,
    icon: "lamp",
    accent: "sparkles",
    tone: "butter",
  },
  {
    key: "window-plant",
    name: "Window fern",
    description: "A soft green friend for the study window.",
    room: "study",
    category: "plant",
    requiredStars: 30,
    icon: "leaf",
    accent: "flower",
    tone: "sage",
  },
  {
    key: "star-mobile",
    name: "Paper star mobile",
    description: "Tiny stars that turn slowly above the bed.",
    room: "bedroom",
    category: "decor",
    requiredStars: 40,
    icon: "star",
    accent: "moon",
    tone: "lavender",
  },
  {
    key: "lavender-pillow",
    name: "Lavender pillow",
    description: "An extra-soft pillow in a gentle lavender shade.",
    room: "bedroom",
    category: "decor",
    requiredStars: 55,
    icon: "moon",
    accent: "heart",
    tone: "lavender",
  },
  {
    key: "tea-shelf",
    name: "Little tea shelf",
    description: "A shelf of tiny tins for quiet kitchen rituals.",
    room: "kitchen",
    category: "furniture",
    requiredStars: 70,
    icon: "cup",
    accent: "flower",
    tone: "peach",
  },
  {
    key: "hanging-herbs",
    name: "Hanging herbs",
    description: "Sage and mint drying gently by the window.",
    room: "kitchen",
    category: "plant",
    requiredStars: 85,
    icon: "leaf",
    accent: "sprout",
    tone: "sage",
  },
  {
    key: "rose-trellis",
    name: "Blush rose trellis",
    description: "A climbing rose for the garden fence.",
    room: "garden",
    category: "plant",
    requiredStars: 100,
    icon: "flower",
    accent: "heart",
    tone: "blush",
  },
  {
    key: "butterfly-house",
    name: "Butterfly house",
    description: "A tiny shelter for very important little guests.",
    room: "garden",
    category: "garden",
    requiredStars: 125,
    icon: "flower",
    accent: "sparkles",
    tone: "sky",
  },
  {
    key: "garden-lantern",
    name: "Garden lantern",
    description: "A warm lantern for twilight in the garden.",
    room: "garden",
    category: "decor",
    requiredStars: 150,
    icon: "lamp",
    accent: "moon",
    tone: "butter",
  },
  {
    key: "memory-garland",
    name: "Memory garland",
    description: "A string of little frames for your favorite moments.",
    room: "memory",
    category: "decor",
    requiredStars: 175,
    icon: "camera",
    accent: "heart",
    tone: "blush",
  },
  {
    key: "golden-frame",
    name: "Golden memory frame",
    description: "A warm frame for a truly treasured memory.",
    room: "memory",
    category: "decor",
    requiredStars: 210,
    icon: "frame",
    accent: "star",
    tone: "butter",
  },
  {
    key: "artist-easel",
    name: "Tiny artist easel",
    description: "A place for bold colors and unfinished ideas.",
    room: "study",
    category: "furniture",
    requiredStars: 240,
    icon: "flower",
    accent: "sparkles",
    tone: "blush",
  },
  {
    key: "window-seat",
    name: "Window reading seat",
    description: "A soft seat for doing absolutely nothing for a while.",
    room: "bedroom",
    category: "furniture",
    requiredStars: 280,
    icon: "armchair",
    accent: "moon",
    tone: "sky",
  },
  {
    key: "star-hairclip",
    name: "Star hairclip",
    description: "A small golden star for your little character.",
    room: "character",
    category: "accessory",
    requiredStars: 320,
    icon: "star",
    accent: "sparkles",
    tone: "butter",
  },
  {
    key: "sage-satchel",
    name: "Sage satchel",
    description: "A tiny bag for collecting ideas and interesting stones.",
    room: "character",
    category: "accessory",
    requiredStars: 365,
    icon: "compass",
    accent: "leaf",
    tone: "sage",
  },
  {
    key: "cloudberry-cat-bed",
    name: "Cloudberry Cat Nap Basket",
    description: "A gingham nest with a cloud-soft cushion, made for a very sleepy little guest.",
    room: "bedroom",
    category: "furniture",
    requiredStars: 410,
    icon: "cat",
    accent: "heart",
    tone: "peach",
  },
  {
    key: "moon-phase-tea-cart",
    name: "Moon-Phase Tea Cart",
    description: "A tiny brass cart with a moon-shaped kettle and a place for one more cup.",
    room: "kitchen",
    category: "furniture",
    requiredStars: 465,
    icon: "cup",
    accent: "moon",
    tone: "lavender",
  },
  {
    key: "pocket-planetarium",
    name: "Pocket Planetarium Globe",
    description: "A little turning globe that keeps your newest curiosities close at hand.",
    room: "study",
    category: "decor",
    requiredStars: 530,
    icon: "globe",
    accent: "star",
    tone: "sky",
  },
  {
    key: "wildflower-memory-press",
    name: "Wildflower Memory Press",
    description: "A flower press for keeping the colors of a day you want to remember.",
    room: "memory",
    category: "decor",
    requiredStars: 610,
    icon: "flower",
    accent: "heart",
    tone: "blush",
  },
  {
    key: "firefly-mushroom-lantern",
    name: "Firefly Mushroom Lantern",
    description: "A storybook mushroom lantern with tiny fireflies tucked beneath its cap.",
    room: "garden",
    category: "garden",
    requiredStars: 700,
    icon: "lamp",
    accent: "sparkles",
    tone: "sage",
  },
  {
    key: "honeycomb-spice-carousel",
    name: "Honeycomb Spice Carousel",
    description: "A honey-gold turning shelf for little jars of tea, herbs, and warm ideas.",
    room: "kitchen",
    category: "furniture",
    requiredStars: 790,
    icon: "cup",
    accent: "flower",
    tone: "butter",
  },
  {
    key: "cloudberry-reading-nook",
    name: "Cloudberry Reading Nook",
    description: "A tucked-away reading seat with quilted cushions and a ladder for favorite books.",
    room: "study",
    category: "furniture",
    requiredStars: 880,
    icon: "armchair",
    accent: "book",
    tone: "peach",
  },
  {
    key: "star-tide-hair-bow",
    name: "Star-Tide Hair Bow",
    description: "A soft little bow stitched with a crescent moon and a trail of tiny stars.",
    room: "character",
    category: "accessory",
    requiredStars: 980,
    icon: "moon-star",
    accent: "heart",
    tone: "lavender",
  },
];

const roomLabels: Record<Room, string> = {
  bedroom: "Bedroom",
  study: "Study",
  kitchen: "Kitchen",
  garden: "Garden",
  memory: "Memory wall",
  character: "Character",
};

const iconMap: Record<string, LucideIcon> = {
  moon: Moon,
  book: BookOpen,
  cup: Coffee,
  sprout: Sprout,
  frame: Frame,
  lamp: LampDesk,
  leaf: Leaf,
  star: Star,
  flower: Flower2,
  camera: Camera,
  armchair: Armchair,
  compass: Compass,
  cat: Cat,
  globe: Globe2,
  "moon-star": MoonStar,
  heart: Heart,
  sparkles: Sparkles,
};

const filters: { value: "all" | Room; label: string }[] = [
  { value: "all", label: "All keepsakes" },
  { value: "bedroom", label: "Bedroom" },
  { value: "study", label: "Study" },
  { value: "kitchen", label: "Kitchen" },
  { value: "garden", label: "Garden" },
  { value: "memory", label: "Memory wall" },
  { value: "character", label: "Character" },
];

function GiftArt({ gift, feature = false }: { gift: Gift; feature?: boolean }) {
  const MainIcon = iconMap[gift.icon] ?? Gift;
  const AccentIcon = iconMap[gift.accent] ?? Sparkles;

  return (
    <div
      aria-hidden="true"
      className={`gift-art gift-art--${gift.tone}${feature ? " gift-art--feature" : ""}`}
    >
      <span className="gift-art__sun" />
      <span className="gift-art__shelf gift-art__shelf--back" />
      <span className="gift-art__shelf gift-art__shelf--front" />
      <span className="gift-art__sparkle gift-art__sparkle--one"><Sparkles /></span>
      <span className="gift-art__sparkle gift-art__sparkle--two"><Star /></span>
      <span className="gift-art__main"><MainIcon strokeWidth={1.35} /></span>
      <span className="gift-art__accent gift-art__accent--left"><AccentIcon strokeWidth={1.5} /></span>
      <span className="gift-art__accent gift-art__accent--right"><Heart strokeWidth={1.6} /></span>
      <span className="gift-art__label">a little wonder</span>
    </div>
  );
}

function starLabel(stars: number): string {
  return stars === 0 ? "A welcome gift" : `Unlocks at ${stars} stars`;
}

export function GiftCollection() {
  const [activeRoom, setActiveRoom] = useState<"all" | Room>("all");
  const [selectedGift, setSelectedGift] = useState<Gift | null>(null);
  const featuredGift = gifts.find((gift) => gift.key === "cloudberry-cat-bed");
  const visibleGifts = useMemo(
    () => (activeRoom === "all" ? gifts : gifts.filter((gift) => gift.room === activeRoom)),
    [activeRoom],
  );

  return (
    <main className="gift-page">
      <div className="gift-page__wrap">
        <header className="gift-topbar">
          <div className="gift-wordmark">
            <span className="gift-wordmark__name">PROJECT 365</span>
            <span className="gift-wordmark__divider" aria-hidden="true">·</span>
            <span className="gift-wordmark__sub">My Little Living World</span>
          </div>
          <div className="gift-topbar__tag"><Sparkles aria-hidden="true" /> The keepsake drawer</div>
        </header>

        <section className="gift-intro" aria-labelledby="gift-title">
          <div>
            <p className="eyebrow">A small thank-you for every small step</p>
            <h1 id="gift-title" className="display-title gift-intro__title">
              Little wonders,<br />
              <span>waiting to find you.</span>
            </h1>
            <p className="gift-intro__copy">
              A drawer of one-of-a-kind things to make your little world feel unmistakably yours.
            </p>
          </div>
          <div className="gift-intro__seal" aria-label="Twenty-nine keepsakes across six little spaces">
            <span className="gift-intro__seal-number">29</span>
            <span className="gift-intro__seal-label">little<br />keepsakes</span>
            <span className="gift-intro__seal-sparkle"><Sparkles aria-hidden="true" /></span>
          </div>
        </section>

        <section className="gift-feature" aria-label="Featured keepsake">
          {featuredGift ? (
            <div className="gift-feature__main">
              <div className="gift-feature__art"><GiftArt gift={featuredGift} feature /></div>
              <div className="gift-feature__copy">
                <p className="eyebrow">Just added · bedroom treasure</p>
                <h2 className="display-title">{featuredGift.name}</h2>
                <p>{featuredGift.description}</p>
                <Button
                  type="button"
                  variant="secondary"
                  className="gift-feature__button"
                  onClick={() => setSelectedGift(featuredGift)}
                >
                  Unwrap its little story <ArrowRight aria-hidden="true" />
                </Button>
              </div>
            </div>
          ) : null}
          <aside className="gift-feature__aside">
            <span className="gift-feature__aside-icon"><WandSparkles aria-hidden="true" /></span>
            <p className="eyebrow">Collected, never bought</p>
            <h3 className="display-title">Every star becomes a story.</h3>
            <p>These keepsakes wait for little moments of learning, making, tending, and remembering.</p>
            <div className="gift-feature__promise"><Heart aria-hidden="true" /> Missed days never take a thing away.</div>
          </aside>
        </section>

        <section className="gift-catalog" aria-labelledby="collection-heading">
          <div className="gift-catalog__heading">
            <div>
              <p className="eyebrow">29 keepsakes · 6 corners of your world</p>
              <h2 id="collection-heading" className="display-title">The little collection</h2>
            </div>
            <p className="gift-catalog__note">Find a favorite, then let your everyday moments bring it home.</p>
          </div>

          <div className="gift-filters" role="group" aria-label="Filter keepsakes by room">
            {filters.map((filter) => {
              const isActive = activeRoom === filter.value;
              return (
                <button
                  key={filter.value}
                  type="button"
                  className={`gift-filter${isActive ? " gift-filter--active" : ""}`}
                  aria-pressed={isActive}
                  onClick={() => setActiveRoom(filter.value)}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>

          <p className="gift-catalog__count" aria-live="polite">
            Showing {visibleGifts.length} {visibleGifts.length === 1 ? "keepsake" : "keepsakes"}
            {activeRoom !== "all" ? ` for ${roomLabels[activeRoom]}` : ""}
          </p>

          <div className="gift-grid">
            {visibleGifts.map((gift) => {
              const ItemIcon = iconMap[gift.icon] ?? Gift;
              return (
                <article className="gift-card" key={gift.key}>
                  <button
                    type="button"
                    className="gift-card__open"
                    aria-label={`Discover ${gift.name}`}
                    aria-haspopup="dialog"
                    onClick={() => setSelectedGift(gift)}
                  >
                    <GiftArt gift={gift} />
                    <span className="gift-card__meta">
                      <span className="gift-card__room"><ItemIcon aria-hidden="true" />{roomLabels[gift.room]}</span>
                      <span className="gift-card__stars">
                        {gift.requiredStars === 0 ? <Heart aria-hidden="true" /> : <Star aria-hidden="true" />}
                        {starLabel(gift.requiredStars)}
                      </span>
                    </span>
                    <span className="gift-card__name">{gift.name}</span>
                    <span className="gift-card__description">{gift.description}</span>
                    <span className="gift-card__link">Discover this keepsake <ArrowRight aria-hidden="true" /></span>
                  </button>
                </article>
              );
            })}
          </div>
        </section>

        <footer className="gift-footer">
          <span className="gift-footer__ornament"><Sun aria-hidden="true" /></span>
          <p>No rush to collect them all. Your little world grows at your pace.</p>
          <span className="gift-footer__ornament"><MoonStar aria-hidden="true" /></span>
        </footer>
      </div>

      <Dialog open={selectedGift !== null} onOpenChange={(open) => !open && setSelectedGift(null)}>
        <DialogContent className="gift-dialog">
          {selectedGift ? (
            <>
              <GiftArt gift={selectedGift} feature />
              <DialogHeader className="gift-dialog__header">
                <p className="eyebrow">{roomLabels[selectedGift.room]} keepsake</p>
                <DialogTitle className="display-title gift-dialog__title">{selectedGift.name}</DialogTitle>
                <DialogDescription>{selectedGift.description}</DialogDescription>
              </DialogHeader>
              <div className="gift-dialog__threshold">
                <Star aria-hidden="true" />
                <span>{starLabel(selectedGift.requiredStars)}</span>
              </div>
              <DialogFooter>
                <Button type="button" variant="secondary" onClick={() => setSelectedGift(null)}>
                  Back to the collection
                </Button>
              </DialogFooter>
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </main>
  );
}