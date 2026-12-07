<script lang="ts" module>
  export type NavItemProps = {
    icon?: IconType;
    label?: string;
    selected: boolean;
    foldMode: "only-icon" | "only-text";
    fullMode: "only-icon" | "only-text" | "icon-left" | "icon-right";
    folded?: boolean;
    /** Props forwarded to NavHover; the hover is only rendered when this is set. */
    //hover?: Omit<NavHoverProps, 'visible'>;
    disabled?: boolean;
    selectedClass?: ClassType;
    hoverVisible?: boolean;
    class?: ClassType;
    children?: Snippet;
    onclick?: () => void;
  };
</script>

<script lang="ts">
  import type { Snippet } from "svelte";

  import type { ClassType, IconType } from "../../types";
  import Icon from "../Icon.svelte";

  let {
    icon,
    label,
    selected = false,
    foldMode,
    fullMode,
    folded = false,
    //hover,
    disabled = false,
    selectedClass,
    hoverVisible = $bindable<boolean>(false),
    class: clasz,
    children,
    onclick,
  }: NavItemProps = $props();

  const mode = $derived(folded ? foldMode : fullMode);
  const showIcon = $derived(!!icon && mode !== "only-text");
  const showLabel = $derived(!!label && mode !== "only-icon");
</script>

<!--
@component
```ts
icon?: IconType
label?: string
selected: boolean = false
foldMode: "only-icon" | "only-text"
fullMode: "only-icon" | "only-text" | "icon-left" | "icon-right"
folded?: boolean = false
disabled?: boolean = false
selectedClass?: ClassType
hoverVisible?: boolean = $bindable<boolean>(false)
class?: ClassType
children?: Snippet
onclick?: () => void
```

---

**Notes**

`selectedClass`: CSS classes applied when `selected` is true

`class`: CSS classes applied to the Navbar’s root container.

---

**Example Usage**

```svelte
<NavItem
  icon=House
  label="Home"
  selected={false}
  folded={true}
  foldMode={"only-icon"}
  fullMode={"icon-left"}
  onclick={() => console.log('I got clicked')}
  selectedClass="bg-red-500"
/>
```
-->
<button
  class={[
    "no-select relative flex h-10 w-10 max-w-60 items-center gap-2 truncate rounded-sm border-0 p-2 disabled:text-icon-disabled un:text-icon",
    "before:absolute before:top-1/2 before:left-0 before:h-1/2 before:w-0.75 before:-translate-y-1/2 before:rounded-full before:bg-current",
    { "bg-icon-bg-selected": selected },
    {
      "hover:cursor-pointer hover:bg-icon-bg-hover hover:text-icon-hover":
        !disabled && !selected,
    },
    { "w-full": !folded },
    { "w-auto min-w-10": foldMode === "only-text" },
    selected && selectedClass,
    clasz,
  ]}
  //onmouseenter={() => hover && (hoverVisible = true)}
  onmouseleave={() => (hoverVisible = false)}
  //onfocusin={() => hover && (hoverVisible = true)}
  onfocusout={() => (hoverVisible = false)}
  {onclick}
  {disabled}
>
  {#if children}
    {@render children()}
  {:else if mode === "icon-right"}
    {#if showLabel}<span>{label}</span>{/if}
    {#if showIcon && icon}<Icon {icon} size={24} />{/if}
  {:else}
    {#if showIcon && icon}<Icon {icon} size={24} />{/if}
    {#if showLabel}<span>{label}</span>{/if}
  {/if}
  <!--
	{#if hover}
		<NavHover {...hover} bind:visible={hoverVisible} />
	{/if}
	-->
</button>
