import { cn } from "../lib/utils";
import { useTranslation } from "react-i18next";
import { statusBadge, statusBadgeDefault } from "../lib/status-colors";

export function StatusBadge({ status }: { status: string }) {
  const { t } = useTranslation();
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium whitespace-nowrap shrink-0",
        statusBadge[status] ?? statusBadgeDefault
      )}
    >
      {t([`pages.issues.status.${status}`, `pages.agentDetail.status.${status}`, `common.status.${status}`, status.replace(/_/g, " ")])}
    </span>
  );
}
