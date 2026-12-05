<script lang="ts">
  import type { ClassType } from "#lib/client/types.ts";

  import type { NavItemProps } from "./NavItem.svelte";
  import NavItem from "./NavItem.svelte";
  import ThemeToggle from "./ThemeToggle.svelte";

  type NavItemData = Omit<
    NavItemProps,
    "fullMode" | "foldMode" | "selected" | "onclick"
  > & {
    id: string;
  };

  let {
    navitems,
    folded = false,
    foldMode,
    fullMode,
    selected = $bindable<string>(""),
    selClass,
    class: clasz,
  }: {
    navitems?: NavItemData[];
    folded: boolean;
    foldMode: "only-icon" | "only-text";
    fullMode: "only-icon" | "only-text" | "icon-left" | "icon-right";
    selected: string;
    selClass?: ClassType;
    class?: ClassType;
  } = $props();

  let selectedI = $state(selected);

  const onclick = (id: string) => (selectedI = id);
</script>

<!--
@component
```ts
navitems?: {
	icon?: IconType
	label?: string
	folded?: boolean
	disabled?: boolean
	selectedClass?: ClassType
	hoverVisible?: boolean
	class?: ClassType
	children?: Snippet
	id: string
}[];
folded: boolean
foldMode: 'only-icon' | 'only-text'
fullMode: 'only-icon' | 'only-text' | 'icon-left' | 'icon-right'
selected: string
selClass?: ClassType
class?: ClassType
```
-->
<nav
  class={[
    "relative z-10 flex h-auto flex-col gap-2 border-r border-r-gray-400/10 bg-bg-primary p-2 shadow-[9px_0_10px_2px] shadow-bg-primary",
    clasz,
  ]}
>
  {#each navitems as navitem (navitem.id)}
    <NavItem
      {...navitem}
      selected={navitem.id === selectedI}
      {folded}
      {foldMode}
      {fullMode}
      onclick={() => onclick(navitem.id)}
      selectedClass={navitem.selectedClass ?? selClass}
    />
  {/each}
  <ThemeToggle class="mt-auto" {folded} {foldMode} {fullMode} />
</nav>
