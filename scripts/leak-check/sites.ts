/**
 * The sites behind the door, as the leak check sees them (plan Phase 3, "CRV side"). `locked` turns a site's daily
 * check on: it is set in the same change that records a flip (`door.locked`), never ahead of it, because an open site
 * fails every check by design. `pages` is the site's sitemap as it stood when the site was last open, which the check
 * falls back to when it runs without a session and cannot read the sitemap itself; a run with a session reads the
 * live one and reports any page this list lacks.
 */
export type LockedSite = {
  id: string;
  /** The production host: the one the gate allows after the flip, and the grant's resource. */
  apex: string;
  /** The product's Amplify app, whose default domain must be refused. */
  appId: string;
  locked: boolean;
  /**
   * Whether the gate may show a video on this site's coming-soon page (site-tools 0.10.0's `--video`, `--poster` and
   * `--captions`). Then, and only for the `/_door/` media routes that page itself references, a request without a
   * session may answer with content; with it false any video on the page is a finding.
   */
  comingSoonVideo: boolean;
  pages: readonly string[];
};

export const sites: readonly LockedSite[] = [
  {
    id: "driftline",
    apex: "driftline.app",
    appId: "d20enpqzgrjckq",
    locked: true,
    comingSoonVideo: false,
    pages: ["/", "/product/", "/pricing/", "/compare/", "/continuity/", "/roadmap/", "/early-access/"],
  },
  {
    id: "streamlane",
    apex: "streamlane.app",
    appId: "d1zyi0ovnubxlq",
    locked: true,
    // The 71-second demo on the coming-soon page (Coral-Reef-Ventures/streamlane#2120, 2026-12-20).
    comingSoonVideo: true,
    // The live sitemap on 2026-12-21, read with a session by `pnpm run leak-check --site streamlane`.
    pages: [
      "/",
      "/pricing/",
      "/product/",
      "/product/flow/",
      "/product/agents/",
      "/product/intentset/",
      "/product/work/",
      "/product/goals/",
      "/product/discovery/",
      "/product/import/",
      "/product/delivery/",
      "/product/incidents/",
      "/product/requests/",
      "/product/compliance/",
      "/product/docs/",
      "/product/views/",
      "/product/history/",
      "/product/retros/",
      "/product/details/",
      "/compare/",
      "/compare/atlassian/",
      "/compare/linear/",
      "/compare/plane/",
      "/continuity/",
      "/contact/",
      "/roadmap/",
      "/demo/",
      "/new-product/",
      "/early-access/",
      "/changelog/",
      "/docs/",
      "/docs/ai/",
      "/docs/continuity/",
      "/docs/export-format/",
      "/docs/first-day/",
      "/docs/getting-started/",
      "/docs/github/",
      "/docs/glossary/",
      "/docs/mcp-server/",
      "/docs/model-a-repository/",
      "/docs/moving-from-jira/",
      "/docs/query-language/",
      "/docs/roles/",
      "/docs/security/",
      "/docs/slack/",
      "/docs/subprocessors/",
      "/docs/concepts/",
      "/docs/concepts/compliance/",
      "/docs/concepts/delivery/",
      "/docs/concepts/docs/",
      "/docs/concepts/goals/",
      "/docs/concepts/how-it-fits/",
      "/docs/concepts/ideas/",
      "/docs/concepts/items/",
      "/docs/concepts/optional-features/",
      "/docs/concepts/projects/",
      "/docs/concepts/repo-docs/",
      "/docs/concepts/sessions-and-agents/",
      "/docs/concepts/specs-and-approvals/",
      "/docs/concepts/tasks/",
      "/docs/concepts/teams/",
      "/docs/concepts/triage/",
      "/docs/concepts/views/",
      "/docs/concepts/workflows/",
      "/docs/concepts/your-own-types/",
      "/docs/help/",
      "/docs/help/kb-admin-ai-use/",
      "/docs/help/kb-admin-overview/",
      "/docs/help/kb-admin-people/",
      "/docs/help/kb-admin-teams/",
      "/docs/help/kb-agent-connections/",
      "/docs/help/kb-agent-limits/",
      "/docs/help/kb-agent-tools/",
      "/docs/help/kb-agents-overview/",
      "/docs/help/kb-ai-caps/",
      "/docs/help/kb-approval-policy/",
      "/docs/help/kb-ask-help/",
      "/docs/help/kb-assign-claude/",
      "/docs/help/kb-assigning-work/",
      "/docs/help/kb-atlassian-admin/",
      "/docs/help/kb-attachments/",
      "/docs/help/kb-audit-log/",
      "/docs/help/kb-blocked-work/",
      "/docs/help/kb-bug-workflow/",
      "/docs/help/kb-bulk-changes/",
      "/docs/help/kb-calendar/",
      "/docs/help/kb-changelog/",
      "/docs/help/kb-charts/",
      "/docs/help/kb-claude-code/",
      "/docs/help/kb-collection-retire/",
      "/docs/help/kb-collection-setup/",
      "/docs/help/kb-collections/",
      "/docs/help/kb-command-line/",
      "/docs/help/kb-command-palette/",
      "/docs/help/kb-comments/",
      "/docs/help/kb-company-pages/",
      "/docs/help/kb-company-roadmap/",
      "/docs/help/kb-compliance-access-reviews/",
      "/docs/help/kb-compliance-controls/",
      "/docs/help/kb-compliance-evidence/",
      "/docs/help/kb-compliance-overview/",
      "/docs/help/kb-compliance/",
      "/docs/help/kb-computed/",
      "/docs/help/kb-confluence-import/",
      "/docs/help/kb-controlled-docs/",
      "/docs/help/kb-data-export/",
      "/docs/help/kb-delegations/",
      "/docs/help/kb-delivery-overview/",
      "/docs/help/kb-demo-copy/",
      "/docs/help/kb-dependency-map/",
      "/docs/help/kb-doc-data-blocks/",
      "/docs/help/kb-doc-editor/",
      "/docs/help/kb-doc-status/",
      "/docs/help/kb-doc-tree/",
      "/docs/help/kb-doc-versions/",
      "/docs/help/kb-doc-views/",
      "/docs/help/kb-docs-home/",
      "/docs/help/kb-docs-overview/",
      "/docs/help/kb-dropped-work/",
      "/docs/help/kb-due-dates/",
      "/docs/help/kb-estimation/",
      "/docs/help/kb-github-account/",
      "/docs/help/kb-github-connection/",
      "/docs/help/kb-github-moves/",
      "/docs/help/kb-goals/",
      "/docs/help/kb-idea-delivery/",
      "/docs/help/kb-idea-stages/",
      "/docs/help/kb-ideas-overview/",
      "/docs/help/kb-ideas-public/",
      "/docs/help/kb-ideas/",
      "/docs/help/kb-inbox/",
      "/docs/help/kb-incident-page/",
      "/docs/help/kb-incidents/",
      "/docs/help/kb-item-delivery/",
      "/docs/help/kb-item-history/",
      "/docs/help/kb-item-page/",
      "/docs/help/kb-item-spec/",
      "/docs/help/kb-jira-sync/",
      "/docs/help/kb-keyboard-shortcuts/",
      "/docs/help/kb-labels/",
      "/docs/help/kb-linked-items/",
      "/docs/help/kb-moving-items/",
      "/docs/help/kb-my-work/",
      "/docs/help/kb-new-doc/",
      "/docs/help/kb-new-item/",
      "/docs/help/kb-old-links/",
      "/docs/help/kb-organization-ai/",
      "/docs/help/kb-organizations/",
      "/docs/help/kb-people-shown/",
      "/docs/help/kb-picker/",
      "/docs/help/kb-preview-panel/",
      "/docs/help/kb-product-areas/",
      "/docs/help/kb-product-model/",
      "/docs/help/kb-profile-account/",
      "/docs/help/kb-project-items/",
      "/docs/help/kb-project-outcome-check/",
      "/docs/help/kb-project-progress/",
      "/docs/help/kb-project-session/",
      "/docs/help/kb-project-workflow/",
      "/docs/help/kb-projects-section/",
      "/docs/help/kb-properties/",
      "/docs/help/kb-property-rail/",
      "/docs/help/kb-pull-request-page/",
      "/docs/help/kb-pull-requests/",
      "/docs/help/kb-queries/",
      "/docs/help/kb-questions/",
      "/docs/help/kb-record-drift/",
      "/docs/help/kb-release-planning/",
      "/docs/help/kb-release-readiness/",
      "/docs/help/kb-release-versions/",
      "/docs/help/kb-releases/",
      "/docs/help/kb-repo-docs/",
      "/docs/help/kb-reports/",
      "/docs/help/kb-request-rights/",
      "/docs/help/kb-request-workflow/",
      "/docs/help/kb-requests-from-website/",
      "/docs/help/kb-requests/",
      "/docs/help/kb-retro-phases/",
      "/docs/help/kb-retros/",
      "/docs/help/kb-review-environments/",
      "/docs/help/kb-roadmap-baselines/",
      "/docs/help/kb-roadmap-milestones/",
      "/docs/help/kb-roadmap/",
      "/docs/help/kb-roles/",
      "/docs/help/kb-saved-views/",
      "/docs/help/kb-scheduled-runs-team/",
      "/docs/help/kb-scheduled-runs/",
      "/docs/help/kb-search/",
      "/docs/help/kb-session-claude/",
      "/docs/help/kb-sidebar/",
      "/docs/help/kb-similar-ideas/",
      "/docs/help/kb-slack-using/",
      "/docs/help/kb-slack/",
      "/docs/help/kb-spec-approvals/",
      "/docs/help/kb-spec-base-branch/",
      "/docs/help/kb-streamlane-moves/",
      "/docs/help/kb-table-and-board/",
      "/docs/help/kb-task-workflow/",
      "/docs/help/kb-team-sections/",
      "/docs/help/kb-team-settings/",
      "/docs/help/kb-terms-acceptance/",
      "/docs/help/kb-trash/",
      "/docs/help/kb-triage/",
      "/docs/help/kb-upkeep/",
      "/docs/help/kb-visiting/",
      "/docs/help/kb-watching/",
      "/docs/help/kb-working-sessions/",
    ],
  },
];

/**
 * What a host is expected to do. `gated`: the gate answers it (the apex, or a temporary app's host). `redirect`: an
 * Amplify rule sends it to the apex before the gate runs (`www`). `refused`: the gate's host check answers 403 (the
 * app's own amplifyapp.com domain, which stays reachable after the custom domain is added).
 */
export type HostRole = "gated" | "redirect" | "refused";

export type CheckedHost = { site: LockedSite; host: string; role: HostRole };

const hostShape = /^(?=.{1,253}$)[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)+$/;

/**
 * `CRV_DOOR_TEST_HOSTS`'s format, the backend's own (`<site>:<host>` pairs, comma-separated): a temporary app's host
 * is gated, and the CRV app issues tickets for it only while it is listed there too.
 */
export const parseTestHosts = (value: string | undefined): { site: string; host: string }[] =>
  (value ?? "")
    .split(",")
    .map((entry) => entry.trim())
    .filter(Boolean)
    .map((entry) => {
      const [site, host, extra] = entry.split(":");
      if (!site || !host || extra !== undefined || !hostShape.test(host) || !sites.some((s) => s.id === site)) {
        throw new Error(
          `a test host must be <site>:<host> with a site of ${sites.map((s) => s.id).join(", ")}: ${entry}`,
        );
      }
      return { site, host };
    });

/** Every host the check visits for a site: the apex, www, the app's amplifyapp.com domain, and any test host. */
export const hostsOf = (site: LockedSite, testHosts: { site: string; host: string }[]): CheckedHost[] => [
  { site, host: site.apex, role: "gated" },
  { site, host: `www.${site.apex}`, role: "redirect" },
  { site, host: `main.${site.appId}.amplifyapp.com`, role: "refused" },
  ...testHosts
    .filter((test) => test.site === site.id)
    .map((test) => ({ site, host: test.host, role: "gated" as const })),
];
