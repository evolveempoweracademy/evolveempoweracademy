import type { AdvancedFilters } from "@/components/crm/leads/AdvancedFiltersDrawer";

/**
 * The leads list remembers the rep's current view (tab, filters, search, page) for
 * the browser-tab session, so opening a lead and coming back — via Back, the sidebar
 * or the browser — returns to the same filtered list. Cleared on sign-out.
 */
const KEY = "crm-leads-view";

export interface SavedLeadsView {
  tab: string;
  search: string;
  untouchedOnly: boolean;
  filters: AdvancedFilters;
  page: number;
}

export function loadLeadsView(): SavedLeadsView | null {
  try {
    const raw = window.sessionStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as SavedLeadsView) : null;
  } catch {
    return null;
  }
}

export function saveLeadsView(view: SavedLeadsView) {
  try {
    window.sessionStorage.setItem(KEY, JSON.stringify(view));
  } catch {
    // Storage full or blocked: the list still works, it just won't be remembered.
  }
}

export function clearLeadsView() {
  try {
    window.sessionStorage.removeItem(KEY);
  } catch {
    // ignore
  }
}
