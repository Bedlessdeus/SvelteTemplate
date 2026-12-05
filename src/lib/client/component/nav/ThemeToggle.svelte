<script lang="ts">
	import Moon from '@lucide/svelte/icons/moon';
	import Sun from '@lucide/svelte/icons/sun';
	import { onMount } from 'svelte';

	import { theme } from '../../theme.svelte';
	import NavItem, { type NavItemProps } from './NavItem.svelte';

	let props: Omit<NavItemProps, 'icon' | 'label' | 'selected' | 'onclick'> = $props();

	onMount(() => theme.sync());
</script>

<NavItem
	{...props}
	icon={theme.dark ? Sun : Moon}
	label={theme.dark ? 'Light mode' : 'Dark mode'}
	selected={false}
	onclick={() => theme.toggle()}
/>
