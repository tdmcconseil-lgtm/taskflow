import type { Metadata } from "next";
import { requireUser } from "@/lib/auth/dal";
import { getEventFeed } from "@/lib/events";
import { getDictionary, getLocale } from "@/lib/i18n/server";
import { MarkEventsRead } from "@/components/MarkEventsRead";
import { EventFilter } from "@/components/EventFilter";
import { EventList } from "@/components/EventList";
import { effectiveSort, sortControlProps } from "@/lib/sort";
import { getUserFilterPrefs, resolveIncludeOwn } from "@/lib/filter-prefs";
import { SortControl } from "@/components/SortControl";
import { ResetFilters } from "@/components/ResetFilters";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getDictionary();
  return { title: t.pageTitles.events };
}

export default async function EvenementsPage({
  searchParams,
}: PageProps<"/app/evenements">) {
  const user = await requireUser();
  const t = await getDictionary();
  const locale = await getLocale();
  const sp = await searchParams;
  const prefs = await getUserFilterPrefs(user.id);
  const includeOwn = resolveIncludeOwn(sp.mine, prefs.event);
  const sort = effectiveSort("event", sp, prefs.event);
  const filtersActive =
    sp.mine !== undefined ||
    sp.esort !== undefined ||
    sp.edir !== undefined ||
    prefs.event != null;
  const groups = await getEventFeed(
    user.id,
    user.eventsReadAt ?? null,
    t,
    includeOwn,
    100,
    undefined,
    sort,
  );

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <MarkEventsRead />

      <div>
        <h1 className="text-2xl font-semibold tracking-tight">{t.events.title}</h1>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">{t.events.desc}</p>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <EventFilter hideMine={!includeOwn} />
          <div className="flex flex-wrap items-center gap-2">
            {groups.length > 0 && <SortControl {...sortControlProps("event", sp, t, prefs.event)} />}
            {filtersActive && (
              <ResetFilters contentType="event" params={["mine", "esort", "edir"]} />
            )}
          </div>
        </div>
      </div>

      <EventList groups={groups} emptyLabel={t.events.empty} locale={locale} />
    </div>
  );
}
