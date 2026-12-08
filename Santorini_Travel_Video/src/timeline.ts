import {FPS, TARGET_DURATION_FRAMES} from './config';

/**
 * Κοινά μεταδεδομένα πλάνων για την οριζόντια και την κάθετη έκδοση.
 *
 * Τα αρχεία στο public/assets/footage/processed/ παράγονται από τα πρωτότυπα
 * (public/assets/footage/original/) με το scripts/process-footage.sh και είναι
 * ήδη κομμένα στο τμήμα που χρησιμοποιείται, σε σταθερό ρυθμό καρέ.
 */

export type Framing = {
	/** Οριζόντια θέση εστίασης 0 (αριστερά) … 1 (δεξιά). */
	x: number;
	/** Κατακόρυφη θέση εστίασης 0 (πάνω) … 1 (κάτω). */
	y: number;
	/** Επιπλέον μεγέθυνση πάνω από το ελάχιστο «cover» (1 = καμία). */
	zoom: number;
};

export type Grade = {
	exposure?: number;
	temperature?: number;
	tint?: number;
	contrast?: number;
	saturation?: number;
	vibrance?: number;
	highlights?: number;
	shadows?: number;
};

export type TransitionKind = 'cut' | 'crossDissolve' | 'slide' | 'dipToBlack';

export type Shot = {
	id: string;
	title: string;
	/** Αρχείο μέσα στο public/ */
	file: string;
	/** Πραγματικές διαστάσεις του επεξεργασμένου αρχείου */
	sourceWidth: number;
	sourceHeight: number;
	/** Διάρκεια του Sequence (καρέ), μαζί με το τμήμα επικάλυψης των μεταβάσεων */
	durationInFrames: number;
	/** Καρέ που παραλείπονται στην αρχή του επεξεργασμένου αρχείου */
	trimBefore: number;
	/** 1 = κανονική ταχύτητα, 0.5 = slow motion (μόνο από πηγή 50 fps) */
	playbackRate: number;
	grade: Grade;
	vignette: number; // 0 = κανένα
	framing: {landscape: Framing; portrait: Framing};
	/** Μετάβαση ΠΡΟΣ το επόμενο πλάνο */
	transitionOut: {kind: TransitionKind; durationInFrames: number};
};

const NO_TRANSITION = {kind: 'cut', durationInFrames: 0} as const;

export const SHOTS: Shot[] = [
	{
		id: 'shot01',
		title: 'Caldera drone flight — εναρκτήριο πλάνο',
		file: 'assets/footage/processed/shot01_caldera_drone.mp4',
		sourceWidth: 3840,
		sourceHeight: 2160,
		durationInFrames: 180,
		trimBefore: 0,
		playbackRate: 1,
		grade: {temperature: 0.06, contrast: 1.05, saturation: 1.04, vibrance: 0.08},
		vignette: 0.3,
		framing: {
			landscape: {x: 0.5, y: 0.5, zoom: 1},
			portrait: {x: 0.5, y: 0.5, zoom: 1},
		},
		transitionOut: {kind: 'crossDissolve', durationInFrames: 15},
	},
	{
		id: 'shot02',
		title: 'Oia — λευκή κυκλαδίτικη αρχιτεκτονική',
		file: 'assets/footage/processed/shot02_oia_architecture.mp4',
		sourceWidth: 3840,
		sourceHeight: 2160,
		durationInFrames: 190,
		trimBefore: 0,
		playbackRate: 1,
		grade: {temperature: 0.04, contrast: 1.04, saturation: 1.02},
		vignette: 0,
		framing: {
			landscape: {x: 0.5, y: 0.5, zoom: 1},
			portrait: {x: 0.5, y: 0.5, zoom: 1},
		},
		transitionOut: NO_TRANSITION,
	},
	{
		id: 'shot03',
		title: 'Παραδοσιακά στενά — περπάτημα',
		file: 'assets/footage/processed/shot03_streets.mp4',
		sourceWidth: 3840,
		sourceHeight: 2160,
		durationInFrames: 155,
		trimBefore: 0,
		playbackRate: 1,
		grade: {temperature: 0.05, contrast: 1.03, saturation: 1.0},
		vignette: 0,
		framing: {
			landscape: {x: 0.5, y: 0.5, zoom: 1},
			portrait: {x: 0.5, y: 0.5, zoom: 1},
		},
		transitionOut: {kind: 'slide', durationInFrames: 15},
	},
	{
		id: 'shot04',
		title: 'Σοκάκι με λουλούδια — λεπτομέρειες',
		file: 'assets/footage/processed/shot04_floral_alley.mp4',
		sourceWidth: 3840,
		sourceHeight: 2160,
		durationInFrames: 185,
		trimBefore: 0,
		playbackRate: 1,
		grade: {temperature: 0.04, contrast: 1.03, saturation: 1.03},
		vignette: 0,
		framing: {
			landscape: {x: 0.5, y: 0.5, zoom: 1},
			portrait: {x: 0.5, y: 0.5, zoom: 1},
		},
		transitionOut: NO_TRANSITION,
	},
	{
		id: 'shot05',
		title: 'Καλντέρα και ηφαιστειακοί γκρεμοί',
		file: 'assets/footage/processed/shot05_caldera_cliffs.mp4',
		sourceWidth: 3840,
		sourceHeight: 2160,
		durationInFrames: 185,
		trimBefore: 0,
		playbackRate: 1,
		grade: {temperature: 0.03, contrast: 1.06, saturation: 1.03},
		vignette: 0.28,
		framing: {
			landscape: {x: 0.5, y: 0.5, zoom: 1},
			portrait: {x: 0.5, y: 0.5, zoom: 1},
		},
		transitionOut: {kind: 'crossDissolve', durationInFrames: 10},
	},
	{
		id: 'shot06',
		title: 'Λιμάνι και θάλασσα της καλντέρας',
		file: 'assets/footage/processed/shot06_port.mp4',
		sourceWidth: 3840,
		sourceHeight: 2160,
		durationInFrames: 160,
		trimBefore: 0,
		playbackRate: 1,
		grade: {temperature: 0.03, contrast: 1.04, saturation: 1.02},
		vignette: 0.22,
		framing: {
			landscape: {x: 0.5, y: 0.5, zoom: 1},
			portrait: {x: 0.5, y: 0.5, zoom: 1},
		},
		transitionOut: {kind: 'dipToBlack', durationInFrames: 20},
	},
	{
		id: 'shot07',
		title: 'Χρυσή ώρα — άνθρωποι απολαμβάνουν το ηλιοβασίλεμα',
		file: 'assets/footage/processed/shot07_sunset_people.mp4',
		sourceWidth: 3840,
		sourceHeight: 2160,
		durationInFrames: 195,
		trimBefore: 0,
		playbackRate: 1,
		grade: {temperature: 0.1, contrast: 1.05, saturation: 1.02},
		vignette: 0.35,
		framing: {
			landscape: {x: 0.5, y: 0.5, zoom: 1},
			portrait: {x: 0.5, y: 0.5, zoom: 1},
		},
		transitionOut: {kind: 'crossDissolve', durationInFrames: 15},
	},
	{
		id: 'shot08',
		title: 'Ηλιοβασίλεμα στην Οία — κλείσιμο',
		file: 'assets/footage/processed/shot08_oia_sunset.mp4',
		sourceWidth: 3840,
		sourceHeight: 2160,
		durationInFrames: 175,
		trimBefore: 0,
		playbackRate: 1,
		grade: {temperature: 0.12, contrast: 1.06, saturation: 1.03},
		vignette: 0.4,
		framing: {
			landscape: {x: 0.5, y: 0.5, zoom: 1},
			portrait: {x: 0.5, y: 0.5, zoom: 1},
		},
		transitionOut: NO_TRANSITION,
	},
];

/** Σύνολο διαρκειών πλάνων − σύνολο επικαλύψεων μεταβάσεων. */
export const computeTimeline = (shots: Shot[]) => {
	const rawFrames = shots.reduce((sum, s) => sum + s.durationInFrames, 0);
	const overlapFrames = shots
		.slice(0, -1)
		.reduce((sum, s) => sum + s.transitionOut.durationInFrames, 0);
	const totalFrames = rawFrames - overlapFrames;

	// Χρονική θέση κάθε πλάνου στο τελικό βίντεο
	let cursor = 0;
	const placed = shots.map((s, i) => {
		const start = cursor;
		const end = start + s.durationInFrames;
		const next = i < shots.length - 1 ? s.transitionOut.durationInFrames : 0;
		cursor = end - next;
		return {id: s.id, start, end};
	});

	return {rawFrames, overlapFrames, totalFrames, placed};
};

export const TIMELINE = computeTimeline(SHOTS);

if (TIMELINE.totalFrames !== TARGET_DURATION_FRAMES) {
	throw new Error(
		`Timeline is ${TIMELINE.totalFrames} frames (${TIMELINE.rawFrames} − ${TIMELINE.overlapFrames}), expected ${TARGET_DURATION_FRAMES} = ${TARGET_DURATION_FRAMES / FPS} s.`,
	);
}
