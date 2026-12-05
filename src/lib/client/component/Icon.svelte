<script lang="ts">
  import type { LucideIcon } from "@lucide/svelte";

  import type { ClassType } from "../types";

  let {
    icon: Icon,
    size,
    class: clasz,
  }: {
    icon: LucideIcon;
    size?: number;
    class?: ClassType;
  } = $props();
</script>

<!--
@component
```ts
icon: Icon
size?: number
class?: ClassType
```
-->
<Icon class={clasz} {size} />
