import Building from '@lucide/astro/icons/building';
import Clock from '@lucide/astro/icons/clock';
import FileText from '@lucide/astro/icons/file-text';
import House from '@lucide/astro/icons/house';
import Lock from '@lucide/astro/icons/lock';
import Messages from '@lucide/astro/icons/messages-square';
import Receipt from '@lucide/astro/icons/receipt-text';
import Scale from '@lucide/astro/icons/scale';
import Shield from '@lucide/astro/icons/shield-check';
import UserCheck from '@lucide/astro/icons/user-check';
import Users from '@lucide/astro/icons/users';

// Ключи совпадают с id в services.json.
export const serviceIcons: Record<string, typeof Scale> = {
  corporate: Building,
  criminal: Shield,
  realestate: House,
  family: Users,
  tax: Receipt,
  disputes: Scale,
};

export const advantageIcons = [UserCheck, FileText, Messages, Lock, Clock, Scale];
