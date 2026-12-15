import { Button } from "@heroui/react";
import { PanelLeft } from "lucide-react";
import type { ReactNode } from "react";
import { useSidebar } from "./sidebar";

type PageContainerProps = {
  actions?: ReactNode;
  children: ReactNode;
};

export function PageContainer(props: PageContainerProps) {
  const sidebar = useSidebar();

  return (
    <div className="w-full">
      <header className="flex h-13 w-full items-center justify-between px-1">
        <div className="flex">
          <Button
            isIconOnly
            aria-label="toggle sidebar"
            variant="ghost"
            size="sm"
            className="md:hidden"
            onPress={sidebar.open}
          >
            <PanelLeft />
          </Button>
        </div>

        {props.actions}
      </header>

      <main className="animate-slide-in mx-auto flex max-w-150 flex-col gap-4 px-1 py-4">
        {props.children}
      </main>
    </div>
  );
}
