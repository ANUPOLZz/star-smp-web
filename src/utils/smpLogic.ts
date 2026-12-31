import type { RuleCategory, RuleEntry, SectionItem } from '../data/smpData';

export function filterRules(rules: RuleEntry[], category: RuleCategory): RuleEntry[] {
  return rules.filter((rule) => rule.category === category);
}

/**
 * Determines which page section should be marked active in the navigation bar
 * based on current scroll position, viewport height, and document height.
 * Handles edge cases at the very top (always first section) and near the bottom
 * (last section) so indicators never stall or skip short sections.
 */
export function resolveActiveSection(
  sections: SectionItem[],
  scrollY: number,
  viewportHeight: number,
  docHeight: number,
  headerOffset: number = 120
): string {
  if (sections.length === 0) return 'home';

  if (scrollY <= 40) {
    return sections[0].id;
  }

  // If the user has scrolled to the bottom of the document, activate the final section
  if (scrollY + viewportHeight >= docHeight - 60) {
    return sections[sections.length - 1].id;
  }

  // Use a probe line slightly below the sticky header (top third of viewport)
  const probeY = scrollY + headerOffset + viewportHeight * 0.18;

  let active = sections[0].id;
  for (const section of sections) {
    if (section.top <= probeY) {
      active = section.id;
    } else {
      break;
    }
  }
  return active;
}

/**
 * Validates that a configured external store URL uses http or https.
 */
export function isValidStoreUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}
