import PagePlaceholder from "@/components/layout/PagePlaceholder";
import PageShell from "@/components/layout/PageShell";
import { common } from "@/i18n/en/common";

export default function ForRealtors() {
  return (
    <PageShell>
      <PagePlaceholder title={common.pageTitles.forRealtors} />
    </PageShell>
  );
}
