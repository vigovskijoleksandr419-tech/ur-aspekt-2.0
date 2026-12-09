import Banknote from '@lucide/astro/icons/banknote';
import Briefcase from '@lucide/astro/icons/briefcase';
import Building from '@lucide/astro/icons/building';
import Car from '@lucide/astro/icons/car';
import FilePen from '@lucide/astro/icons/file-pen-line';
import Gavel from '@lucide/astro/icons/gavel';
import Handshake from '@lucide/astro/icons/handshake';
import HeartHandshake from '@lucide/astro/icons/heart-handshake';
import House from '@lucide/astro/icons/house';
import KeyRound from '@lucide/astro/icons/key-round';
import LandPlot from '@lucide/astro/icons/land-plot';
import Landmark from '@lucide/astro/icons/landmark';
import LifeBuoy from '@lucide/astro/icons/life-buoy';
import Receipt from '@lucide/astro/icons/receipt-text';
import Scale from '@lucide/astro/icons/scale';
import Scroll from '@lucide/astro/icons/scroll-text';
import Shield from '@lucide/astro/icons/shield';
import Siren from '@lucide/astro/icons/siren';
import Stamp from '@lucide/astro/icons/stamp';
import Store from '@lucide/astro/icons/store';

// Ключ = поле icon в services.json.
export const icons: Record<string, typeof Scale> = {
  banknote: Banknote,
  briefcase: Briefcase,
  building: Building,
  car: Car,
  'file-pen-line': FilePen,
  gavel: Gavel,
  handshake: Handshake,
  'heart-handshake': HeartHandshake,
  house: House,
  'key-round': KeyRound,
  'land-plot': LandPlot,
  landmark: Landmark,
  'life-buoy': LifeBuoy,
  'receipt-text': Receipt,
  scale: Scale,
  'scroll-text': Scroll,
  shield: Shield,
  siren: Siren,
  stamp: Stamp,
  store: Store,
};
