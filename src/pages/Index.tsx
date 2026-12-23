import PagePlaceholder from "@/components/layout/PagePlaceholder";
import PageShell from "@/components/layout/PageShell";
import { common } from "@/i18n/en/common";

export default function Index() {
  return (
    <PageShell>
      <PagePlaceholder title={common.pageTitles.home} />
    </PageShell>
  );
}
