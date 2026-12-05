<script lang="ts">
  import { page } from "$app/state";
  import Gauge from "@lucide/svelte/icons/gauge";
  import House from "@lucide/svelte/icons/house";
  import MonitorActivity from "@lucide/svelte/icons/monitor-activity";
  import { MediaQuery } from "svelte/reactivity";

  import Navbar from "#lib/client/component/nav/Navbar.svelte";

  import type { LayoutProps } from "../$types";

  let { children }: LayoutProps = $props();

  const fits = $derived(
    new MediaQuery(`min-width: ${Number(page.data.minSize ?? 0) + 10}rem`),
  );
  let folded = $derived(!fits.current);
  let selected = $state("home");
</script>

<div class="flex h-auto flex-1 flex-row">
  <Navbar
    {folded}
    bind:selected
    foldMode="only-icon"
    fullMode="icon-left"
    selClass="text-red-400"
    navitems={[
      {
        icon: House,
        label: "Home",
        id: "home",
        selectedClass: "text-blue-500",
      },
      {
        icon: MonitorActivity,
        label: "Activity",
        id: "activity",
      },
      {
        icon: Gauge,
        label: "Performance",
        id: "performance",
        selectedClass: "text-green-500",
      },
    ]}
  />

  <main class=" flex flex-1 flex-col p-2">
    {@render children()}
  </main>
</div>
