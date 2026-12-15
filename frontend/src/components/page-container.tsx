import { Button } from "@heroui/react";
import { PanelLeft } from "lucide-react";
import type { ReactNode } from "react";
import { useSidebar } from "./sidebar";

interface PageContainerProps {
  title: string;
  actions?: ReactNode;
  children: ReactNode;
}

export function PageContainer(props: PageContainerProps) {
  const sidebar = useSidebar();

  return (
    <div className="w-full">
      <header className="grid h-13 w-full grid-cols-3 items-center justify-center px-1">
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

        <h1 className="col-end-3 text-center font-bold">{props.title}</h1>

        {props.actions}
      </header>

      <main className="animate-slide-in mx-auto flex max-w-150 flex-col gap-4 px-1 py-4">
        {props.children}
      </main>
    </div>
  );
}
