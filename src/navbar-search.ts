const SEARCH_FORM_SELECTOR = ".nav-search";

function closePanel(form: HTMLFormElement): void {
	const toggleButton = form.querySelector<HTMLButtonElement>(".nav-search__toggle");
	const panel = form.querySelector<HTMLElement>(".nav-search__panel");
	if (!toggleButton || !panel) {
		return;
	}

	panel.hidden = true;
	form.classList.remove("is-open");
	toggleButton.setAttribute("aria-expanded", "false");
}

function openPanel(form: HTMLFormElement): void {
	const toggleButton = form.querySelector<HTMLButtonElement>(".nav-search__toggle");
	const panel = form.querySelector<HTMLElement>(".nav-search__panel");
	const input = form.querySelector<HTMLInputElement>(".nav-search__input");
	if (!toggleButton || !panel || !input) {
		return;
	}

	panel.hidden = false;
	form.classList.add("is-open");
	toggleButton.setAttribute("aria-expanded", "true");
	window.requestAnimationFrame(() => {
		input.focus();
		input.select();
	});
}

function initSearchForm(form: HTMLFormElement): void {
	const toggleButton = form.querySelector<HTMLButtonElement>(".nav-search__toggle");
	const input = form.querySelector<HTMLInputElement>(".nav-search__input");
	if (!toggleButton || !input) {
		return;
	}

	closePanel(form);

	toggleButton.addEventListener("click", () => {
		const panel = form.querySelector<HTMLElement>(".nav-search__panel");
		if (!panel) {
			return;
		}

		if (panel.hidden) {
			openPanel(form);
			return;
		}

		closePanel(form);
	});

	form.addEventListener("submit", (event) => {
		if (!input.value.trim()) {
			event.preventDefault();
			openPanel(form);
		}
	});

	input.addEventListener("keydown", (event) => {
		if (event.key === "Escape") {
			closePanel(form);
			toggleButton.focus();
		}
	});

	document.addEventListener("click", (event) => {
		const target = event.target;
		if (!(target instanceof Node)) {
			return;
		}

		if (!form.contains(target)) {
			closePanel(form);
		}
	});
}

document.querySelectorAll<HTMLFormElement>(SEARCH_FORM_SELECTOR).forEach(initSearchForm);