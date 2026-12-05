<script lang="ts">
	import { resolve } from '$app/paths';
	import { page } from '$app/state';

	type ErrorConfig = {
		title: string;
		message: string;
		description?: string;
	};

	const errorConfigs: Record<number, ErrorConfig> = {
		400: {
			title: 'Bad Request',
			message: 'The request could not be understood by the server.',
			description: 'Please check your input and try again.'
		},
		401: {
			title: 'Unauthorized',
			message: 'You need to be logged in to access this page.',
			description: 'Please login to continue.'
		},
		403: {
			title: 'Forbidden',
			message: 'You do not have permission to access this resource.',
			description: 'If you believe this is a mistake, please contact support.'
		},
		404: {
			title: 'Page Not Found',
			message: 'The page you are looking for could not be found.',
			description: 'The URL may be incorrrect or the page has been moved.'
		},
		500: {
			title: 'Internal Server Error',
			message: 'Something went wrong on our end.',
			description: 'Please try again later.'
		},
		502: {
			title: 'Bad Gateway',
			message: 'The server received an invalid response.',
			description: 'Please try again in a few moments.'
		},
		503: {
			title: 'Service Unavailable',
			message: 'The server is current unavailable.',
			description: 'We are performing maintenance. Please try again soon.'
		},
		504: {
			title: 'Gateway Timeout',
			message: 'The server took too long to respond.',
			description: 'Please try again.'
		}
	};

	const fallback: ErrorConfig = {
		title: 'Oops!',
		message: 'An unexpected error occurred.',
		description: 'Please try again later or contact support'
	};

	const errorCode = $derived(page.status);
	const config = $derived(errorConfigs[errorCode] ?? fallback);

	let message = $derived(() => {
		switch (page.error?.message) {
			case 'Custom Error':
				return 'An Custom / Undefined Error Occurred while processing your request.';
			default:
				return config.message;
		}
	});

	let description = $derived(config.description);
</script>

<main class="flex min-h-screen flex-1 flex-col items-center justify-center p-6">
	<h1
		class={[
			'mb-15 text-8xl font-black',
			{ 'text-red-600': errorCode >= 500 && errorCode < 600 },
			{ 'text-yellow-600': errorCode >= 400 && errorCode < 500 }
		]}
	>
		{errorCode}
	</h1>
	<h2 class="text-2xl font-bold">
		{config.title}
	</h2>
	<h3>
		{message()}
		{description}
	</h3>
	<a href={resolve('')} class="mt-4 inline-block text-blue-600 hover:underline">Go Home</a>
</main>
