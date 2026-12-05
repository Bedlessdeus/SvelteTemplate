<script lang="ts" module>
  import type { Snippet } from "svelte";

  import type { ClassType } from "../../types";

  export type NavHoverProps = {
    label?: string;
    class?: ClassType;
    visible?: boolean;
    /** Which side of the parent the hover is placed on. */
    side?: "left" | "right";
    /** 'hover' shows it only while hovered/focused, 'always' keeps it shown. */
    trigger?: "hover" | "always";
    children?: Snippet;
  };
</script>

<script lang="ts">
  let {
    label,
    class: clasz,
    visible = $bindable(false),
    side = "right",
    trigger = "hover",
    children,
  }: NavHoverProps = $props();
</script>

{#if trigger === "always" || visible}
  <div
    class={[
      "absolute top-0 z-100 flex items-center rounded border border-text-secondary bg-bg-primary p-[0.25rem_0.5rem]",
      side === "right" ? "left-full ml-2" : "right-full mr-2",
      clasz,
    ]}
  >
    {#if children}
      {@render children()}
    {:else}
      <span>{label}</span>
    {/if}
  </div>
{/if}
