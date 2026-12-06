import { basename } from 'node:path';

/** Keep the legacy command's textual output compatible when it is invoked. */
export function commandName(entry = process.argv[1]): 'gimlet' | 'gimlet-works' | 'hb-citadel' {
  const name = entry === undefined ? '' : basename(entry).toLowerCase();
  return name === 'gimlet' || name === 'hb-citadel' ? name : 'gimlet-works';
}
