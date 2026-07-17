/** Join conditional class names — lightweight `clsx` stand-in. */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(' ');
}
