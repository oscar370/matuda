import { commands } from "@/lib/bindings";
import { unwrap } from "@/lib/utils";

export type InitStatus = {
  isInit: () => Promise<boolean>;
  clear: () => void;
};

export function createInitStatus(): InitStatus {
  let cached: Promise<boolean> | undefined;

  return {
    isInit: () => {
      cached ??= unwrap(commands.isInitApp()).catch((error: unknown) => {
        cached = undefined;
        throw error;
      });
      return cached;
    },
    clear: () => {
      cached = undefined;
    },
  };
}
