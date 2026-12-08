import {createEffect, type InteractivitySchema} from 'remotion';

/**
 * Effect 2 — Vignette.
 *
 * Προσαρμοσμένο effect (Canvas 2D) για το `effects` prop του <Video>:
 * σκουραίνει σταδιακά τις άκρες του κάδρου με ελλειπτική ακτινική διαβάθμιση.
 * Γράφτηκε ως 2D effect επειδή το έτοιμο vignette() του @remotion/effects
 * έβγαζε μαύρο κάδρο στον headless Chromium χωρίς GPU που χρησιμοποιούμε.
 */
type SoftVignetteParams = {
	readonly amount?: number; // 0…1 μέγιστο σκοτείνιασμα στις γωνίες
	readonly radius?: number; // 0…1 πού αρχίζει να σκουραίνει (από το κέντρο)
};

const schema = {
	amount: {
		type: 'number',
		min: 0,
		max: 1,
		step: 0.01,
		default: 0.3,
		description: 'Amount',
		hiddenFromList: false,
	},
	radius: {
		type: 'number',
		min: 0,
		max: 1,
		step: 0.01,
		default: 0.55,
		description: 'Radius',
		hiddenFromList: false,
	},
} as const satisfies InteractivitySchema;

const resolve = (p: SoftVignetteParams) => ({
	amount: p.amount ?? 0.3,
	radius: p.radius ?? 0.55,
});

export const softVignette = createEffect<SoftVignetteParams, null>({
	type: 'gr.santorini.softVignette',
	label: 'softVignette()',
	documentationLink: null,
	backend: '2d',
	calculateKey: (params) => {
		const {amount, radius} = resolve(params);
		return `soft-vignette-${amount}-${radius}`;
	},
	setup: () => null,
	apply: ({source, target, width, height, params}) => {
		const ctx = target.getContext('2d');
		if (!ctx) {
			throw new Error('Could not get a 2D context for softVignette().');
		}
		const {amount, radius} = resolve(params);

		ctx.clearRect(0, 0, width, height);
		ctx.drawImage(source, 0, 0, width, height);

		// Ελλειπτική διαβάθμιση: κλιμάκωση ώστε να ακολουθεί το σχήμα του κάδρου
		// Σε κανονικοποιημένο χώρο (κέντρο 0,0 — άκρες ±1) η γωνία απέχει √2
		ctx.save();
		ctx.translate(width / 2, height / 2);
		ctx.scale(width / 2, height / 2);
		const g = ctx.createRadialGradient(0, 0, radius, 0, 0, Math.SQRT2);
		g.addColorStop(0, 'rgba(0,0,0,0)');
		g.addColorStop(0.5, `rgba(0,0,0,${amount * 0.4})`);
		g.addColorStop(1, `rgba(0,0,0,${amount})`);
		ctx.fillStyle = g;
		ctx.fillRect(-1, -1, 2, 2);
		ctx.restore();
	},
	cleanup: () => undefined,
	schema,
	validateParams: ({amount = 0.3, radius = 0.55}) => {
		if (!Number.isFinite(amount) || amount < 0 || amount > 1) {
			throw new TypeError('amount must be between 0 and 1');
		}
		if (!Number.isFinite(radius) || radius < 0 || radius > 1) {
			throw new TypeError('radius must be between 0 and 1');
		}
	},
});
