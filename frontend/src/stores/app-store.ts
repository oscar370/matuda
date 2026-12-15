import type { AppVersions } from "@/lib/bindings";
import { create } from "zustand";
import {
  persist,
  type PersistStorage,
  type StorageValue,
} from "zustand/middleware";

type AppState = AppVersions & {
  setVersions: (versions: Partial<AppVersions>) => void;
};

function isStorageValue(value: unknown): value is StorageValue<AppVersions> {
  return typeof value === "object" && value !== null && "state" in value;
}

// The previous version stored the plain object (`{"daemon":"…","matugen":"…"}`)
// under the same key, while `persist` expects `{"state":…,"version":…}`: wrap
// the old format so existing users keep their versions.
const storage: PersistStorage<AppVersions> = {
  getItem: (name) => {
    const raw = localStorage.getItem(name);
    if (raw === null) return null;

    const parsed: unknown = JSON.parse(raw);
    if (isStorageValue(parsed)) return parsed;
    return { state: parsed as AppVersions, version: 0 };
  },
  setItem: (name, value) => localStorage.setItem(name, JSON.stringify(value)),
  removeItem: (name) => localStorage.removeItem(name),
};

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      daemon: "",
      matugen: "",
      setVersions: (versions) => set(versions),
    }),
    {
      name: "app_store",
      storage,
      partialize: (state) => ({ daemon: state.daemon, matugen: state.matugen }),
      // Hydrating on creation would read localStorage on import, which breaks
      // the build-time prerender: the root route rehydrates on mount instead.
      skipHydration: true,
    },
  ),
);
