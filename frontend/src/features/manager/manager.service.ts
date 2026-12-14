import { commands } from "@/lib/bindings";
import { unwrap } from "@/lib/utils";
import { query } from "@solidjs/router";
import { redirect } from "@solidjs/web";

export const getIsAppInit = query(async () => {
  const init = await unwrap(commands.isInitApp());
  if (init) return redirect("/service");
  return init;
}, "isAppInit");

export function preloadIsAppInit() {
  getIsAppInit();
}
