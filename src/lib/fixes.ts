export type Fix = {
	id: string;
	was: string;
	now: string;
	project: string;
	merged: string;
	title: string;
	problem: string;
	result: string;
	href: string;
	linkText: string;
};

export const fixes: Fix[] = [
	{
		id: 'jupyterlab-19303',
		was: '.jp-Activity',
		now: '.jp-LabShell',
		project: 'JupyterLab',
		merged: 'November 2026',
		title: 'A shortcut broken since 2018',
		problem:
			'Alt+W closed a tab only if you had already clicked into the main area. The menu item worked from anywhere.',
		result: 'Now it works anywhere in the lab, and open dialogs stay out of its reach.',
		href: 'https://github.com/jupyterlab/jupyterlab/pull/19303',
		linkText: 'Read pull request 19303'
	},
	{
		id: 'docling-4457',
		was: './/w:numPr',
		now: 'w:pPr/w:numPr',
		project: 'docling',
		merged: 'October 2026',
		title: 'The text box that numbered its neighbor',
		problem:
			'A list inside a floating text box made the paragraph around it look like a list item too. Nobody had reported it.',
		result:
			'I compared a full conversion before and after. Exactly one line of the document changed.',
		href: 'https://github.com/docling-project/docling/pull/4457',
		linkText: 'Read pull request 4457'
	},
	{
		id: 'browser-use-5673',
		was: 'pixtral-large-latest',
		now: 'mistral-medium-latest',
		project: 'browser-use',
		merged: '2026',
		title: 'A shortcut to a model that was gone',
		problem: 'Mistral had retired the model behind this name, so every call returned an error.',
		result: 'I ran all five names against the live API. Four answered and this one didn’t.',
		href: 'https://github.com/browser-use/browser-use/pull/5673',
		linkText: 'Read pull request 5673'
	},
	{
		id: 'folium-2274',
		was: 'leaflet@1.9.3',
		now: 'leaflet@1.9.4',
		project: 'folium',
		merged: 'August 2026',
		title: 'The wrong page took the blame',
		problem:
			'A test had been failing on the main branch, and the page named in the log wasn’t the cause.',
		result:
			'The error came from an earlier test and stayed in the browser’s log until the next test read it.',
		href: 'https://github.com/python-visualization/folium/pull/2274',
		linkText: 'Read pull request 2274'
	}
];
