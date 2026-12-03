"use client";

import { useState, type ReactNode } from "react";
import { useT } from "@/lib/i18n/context";
import { TabSearch } from "@/components/TabSearch";

type WsTab = "projets" | "membres" | "suivies" | "evenements" | "discussions";
type WsLabelKey = "projects" | "members" | "followed" | "events" | "discussions";

const TABS: { key: WsTab; labelKey: WsLabelKey }[] = [
  { key: "projets", labelKey: "projects" },
  { key: "membres", labelKey: "members" },
  { key: "suivies", labelKey: "followed" },
  { key: "evenements", labelKey: "events" },
  { key: "discussions", labelKey: "discussions" },
];

// Onglets de l'espace. Une loupe au bout de la ligne bascule celle-ci en champ
// de recherche SERVEUR portant sur TOUT l'espace (tous les projets visibles +
// leurs sous-arbres, via TabSearch) ; les résultats s'affichent « en place
// nette » à la place du panneau actif.
export function WorkspaceTabs({
  workspaceId,
  workspaceName,
  initialTab = "projets",
  memberCount,
  projets,
  membres,
  suivies,
  evenements,
  discussions,
}: {
  workspaceId: string;
  // Nom de l'espace (ligne de périmètre de la recherche).
  workspaceName: string;
  initialTab?: WsTab;
  memberCount: number;
  projets: ReactNode;
  membres: ReactNode;
  suivies: ReactNode;
  evenements: ReactNode;
  discussions: ReactNode;
}) {
  const [active, setActive] = useState<WsTab>(initialTab);
  const dict = useT();

  function open(tab: WsTab) {
    setActive(tab);
  }

  const tabs = (
    <div role="tablist" className="flex flex-wrap gap-x-5 gap-y-0.5">
      {TABS.map((t) => (
        <button
          key={t.key}
          type="button"
          role="tab"
          aria-selected={active === t.key}
          onClick={() => open(t.key)}
          className={`-mb-px shrink-0 whitespace-nowrap border-b-2 px-1 py-2.5 text-sm font-medium transition ${
            active === t.key
              ? "border-indigo-600 text-zinc-900 dark:text-white"
              : "border-transparent text-zinc-500 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200"
          }`}
        >
          {t.key === "membres"
            ? `${dict.wsTabs.members} (${memberCount})`
            : dict.wsTabs[t.labelKey]}
        </button>
      ))}
    </div>
  );

  return (
    <TabSearch
      endpoint={`/api/workspaces/${workspaceId}/search`}
      scopeLabel={dict.search.scopeWorkspace.replace("{name}", workspaceName)}
      tabs={tabs}
      historyScopeType="WORKSPACE"
      historyScopeId={workspaceId}
      renderPanels={(searchOpen) => (
        <>
          <div hidden={searchOpen || active !== "projets"}>{projets}</div>
          <div hidden={searchOpen || active !== "membres"}>{membres}</div>
          <div hidden={searchOpen || active !== "suivies"}>{suivies}</div>
          <div hidden={searchOpen || active !== "evenements"}>{evenements}</div>
          <div hidden={searchOpen || active !== "discussions"}>{discussions}</div>
        </>
      )}
    />
  );
}
