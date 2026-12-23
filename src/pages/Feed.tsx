import PagePlaceholder from "@/components/layout/PagePlaceholder";
import PageShell from "@/components/layout/PageShell";
import { common } from "@/i18n/en/common";

export default function Feed() {
  return (
    <PageShell>
      <PagePlaceholder title={common.pageTitles.feed} />
    </PageShell>
  );
}
