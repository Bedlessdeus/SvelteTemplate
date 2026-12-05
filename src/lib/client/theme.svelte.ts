const DARK_CLASS = '-dark-mode';
const STORAGE_KEY = 'color-mode';

class Theme {
	dark = $state(false);
	sync() {
		this.dark = document.documentElement.classList.contains(DARK_CLASS);
	}

	toggle() {
		this.dark = !this.dark;
		document.documentElement.classList.toggle(DARK_CLASS, this.dark);
		localStorage.setItem(STORAGE_KEY, this.dark ? 'dark' : 'light');
	}
}

export const theme = new Theme();
