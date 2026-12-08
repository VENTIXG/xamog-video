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

export const SHOTS: Shot[] = [
	{
		id: 'shot01',
		title: 'Drone πάνω από την καλντέρα και τα Φηρά — άνοιγμα',
		file: 'assets/footage/processed/shot01_caldera_drone.mp4',
		sourceWidth: 1920,
		sourceHeight: 1080,
		durationInFrames: 245,
		trimBefore: 0,
		playbackRate: 1,
		grade: {temperature: 0.05, contrast: 1.03, saturation: 0.96, vibrance: 0.04},
		vignette: 0.25,
		framing: {
			landscape: {x: 0.5, y: 0.5, zoom: 1},
			portrait: {x: 0.62, y: 0.5, zoom: 1},
		},
		transitionOut: {kind: 'crossDissolve', durationInFrames: 15},
	},
	{
		id: 'shot02',
		title: 'Λευκό κυκλαδίτικο χωριό στο χείλος της καλντέρας (slow motion)',
		file: 'assets/footage/processed/shot02_white_village.mp4',
		sourceWidth: 3840,
		sourceHeight: 2160,
		durationInFrames: 230,
		trimBefore: 0,
		// Πηγή 59,94 fps → 50 fps: στο 0.5× κάθε καρέ πηγής εμφανίζεται μία φορά
		playbackRate: 0.5,
		grade: {temperature: 0.06, contrast: 1.08, saturation: 1.04, vibrance: 0.08},
		vignette: 0,
		framing: {
			landscape: {x: 0.5, y: 0.5, zoom: 1},
			portrait: {x: 0.5, y: 0.5, zoom: 1},
		},
		transitionOut: {kind: 'cut', durationInFrames: 0},
	},
	{
		id: 'shot03',
		title: 'Περπάτημα σε εμπορικό στενό με καμάρα',
		file: 'assets/footage/processed/shot03_shop_street.mp4',
		sourceWidth: 2160,
		sourceHeight: 3840,
		durationInFrames: 135,
		trimBefore: 0,
		playbackRate: 1,
		grade: {temperature: 0.04, contrast: 1.04, saturation: 1.02},
		vignette: 0,
		framing: {
			landscape: {x: 0.5, y: 0.55, zoom: 1},
			portrait: {x: 0.5, y: 0.5, zoom: 1},
		},
		transitionOut: {kind: 'slide', durationInFrames: 15},
	},
	{
		id: 'shot04',
		title: 'Σοκάκι με βουκαμβίλια και γαλάζια πόρτα',
		file: 'assets/footage/processed/shot04_flower_alley.mp4',
		sourceWidth: 2160,
		sourceHeight: 3840,
		durationInFrames: 135,
		trimBefore: 0,
		playbackRate: 1,
		grade: {temperature: 0.03, contrast: 1.05, saturation: 1.03},
		vignette: 0,
		framing: {
			landscape: {x: 0.5, y: 0.38, zoom: 1},
			portrait: {x: 0.5, y: 0.5, zoom: 1},
		},
		transitionOut: {kind: 'crossDissolve', durationInFrames: 15},
	},
	{
		id: 'shot05',
		title: 'Κάστρο της Οίας, καλντέρα και Αιγαίο',
		file: 'assets/footage/processed/shot05_oia_castle.mp4',
		sourceWidth: 1920,
		sourceHeight: 1080,
		durationInFrames: 240,
		trimBefore: 0,
		playbackRate: 1,
		grade: {temperature: 0.06, contrast: 1.03, saturation: 0.95, vibrance: 0.03},
		vignette: 0.22,
		framing: {
			landscape: {x: 0.5, y: 0.5, zoom: 1},
			portrait: {x: 0.8, y: 0.5, zoom: 1},
		},
		transitionOut: {kind: 'dipToBlack', durationInFrames: 20},
	},
	{
		id: 'shot06',
		title: 'Χρυσή ώρα — κόσμος περιμένει το ηλιοβασίλεμα στην Οία',
		file: 'assets/footage/processed/shot06_sunset_people.mp4',
		sourceWidth: 1920,
		sourceHeight: 1080,
		durationInFrames: 225,
		trimBefore: 0,
		playbackRate: 1,
		grade: {exposure: 0.12, temperature: 0.08, contrast: 1.04, vibrance: 0.05},
		vignette: 0.3,
		framing: {
			landscape: {x: 0.5, y: 0.5, zoom: 1},
			portrait: {x: 0.42, y: 0.5, zoom: 1},
		},
		transitionOut: {kind: 'crossDissolve', durationInFrames: 20},
	},
	{
		id: 'shot07',
		title: 'Ηλιοβασίλεμα με τον ανεμόμυλο της Οίας — κλείσιμο',
		file: 'assets/footage/processed/shot07_oia_windmill.mp4',
		sourceWidth: 3840,
		sourceHeight: 2160,
		durationInFrames: 225,
		trimBefore: 0,
		playbackRate: 1,
		grade: {temperature: 0.1, contrast: 1.06, saturation: 1.04},
		vignette: 0.35,
		framing: {
			landscape: {x: 0.5, y: 0.5, zoom: 1},
			portrait: {x: 0.72, y: 0.5, zoom: 1},
		},
		transitionOut: {kind: 'cut', durationInFrames: 0},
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
