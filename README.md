# Nothing here

## Comment Standards

- Start the comment with `@component`
- First section should include all the props, their types, including defaults and whether they're optional or bindable.
- Separate sections with `---`
- (Optional Section) should include any quirks this object has or clarify props.
- Include an example usage section with any required `<script>` code and the component markup.

### Reading the prop syntax

| Syntax                    | Meaning                                                                                                 |
| ------------------------- | ------------------------------------------------------------------------------------------------------- |
| `?`                       | The prop is optional; the component can be used without providing it.                                   |
| `= "default"`             | The prop uses `"default"` when no value is provided.                                                    |
| `$bindable<T>("default")` | The prop has type `T`, can be bound by the parent, and starts with `"default"` if no value is provided. |

For example:

```ts
propName?: T = $bindable<T>("test")
```

This means `propName` is an optional, bindable prop of type `T`. It starts with `"test"` when the parent doesn't provide a value.

**Example**

````svelte
<!--
@component
```ts
folded: boolean = false
foldMode: 'only-icon' | 'only-text'
fullMode: 'only-icon' | 'only-text' | 'icon-left' | 'icon-right'
selected: string = $bindable<string>("")
selClass?: ClassType
class?: ClassType
```

---

**Notes**

`selClass`: CSS classes applied to the selected navigation item.
`class`: CSS classes applied to the Navbar’s root container.

---

**Example Usage**

```svelte
<script lang="ts">
	const fits = $derived(new MediaQuery(`min-width: ${Number(page.data.minSize ?? 0) + 10}rem`));
	let folded = $derived(!fits.current);
	let selected = $state('home');
</script>

<Navbar
	{folded}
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
```
-->
````
