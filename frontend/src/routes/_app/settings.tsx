import { PageContainer } from "@/components/page-container";
import { AppActions } from "@/features/manager/app-actions";
import { CheckUpdates } from "@/features/manager/check-updates";
import { ThemeSwitcher } from "@/features/theme/theme-switcher";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_app/settings")({
  component: SettingsPage,
});

function SettingsPage() {
  return (
    <PageContainer title="Settings">
      <ThemeSwitcher />
      <CheckUpdates />
      <AppActions />
    </PageContainer>
  );
}
