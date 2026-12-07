<script lang="ts">
	import { page } from '$app/state';
	import Gauge from '@lucide/svelte/icons/gauge';
	import House from '@lucide/svelte/icons/house';
	import MonitorActivity from '@lucide/svelte/icons/monitor-activity';

	import Navbar from '#lib/client/component/nav/Navbar.svelte';

	import type { LayoutProps } from '../$types';

	let { children }: LayoutProps = $props();

	const foldBreakpoint = $derived(Number(page.data.minSize ?? 0) + 10);
	let selected = $state('home');
</script>

<svelte:head>
	<style media={`(width < ${foldBreakpoint}rem)`}>
		.app-navbar:not([data-folded]) .nav-item {
			width: auto;
		}

		.app-navbar:not([data-folded]) .nav-item__full {
			display: none;
		}

		.app-navbar:not([data-folded]) .nav-item__folded {
			display: flex;
		}
	</style>
</svelte:head>

<div class="flex h-auto flex-1 flex-row">
	<Navbar
		bind:selected
		foldMode="only-icon"
		fullMode="icon-left"
		selClass="text-red-400"
		navitems={[
			{
				icon: House,
				label: 'Home',
				id: 'home',
				selectedClass: 'text-blue-500'
			},
			{
				icon: MonitorActivity,
				label: 'Activity',
				id: 'activity'
			},
			{
				icon: Gauge,
				label: 'Performance',
				id: 'performance',
				selectedClass: 'text-green-500'
			}
		]}
	/>

	<main class=" flex flex-1 flex-col p-2">
		{@render children()}
	</main>
</div>
