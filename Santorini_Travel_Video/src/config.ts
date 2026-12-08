// Γενικές ρυθμίσεις παραγωγής — SANTORINI · A Greek Escape
export const FPS = 25;
export const TARGET_DURATION_FRAMES = 1350; // 54 s × 25 fps

export type Format = 'landscape' | 'portrait';

export const FORMATS: Record<Format, {width: number; height: number}> = {
	landscape: {width: 1920, height: 1080},
	portrait: {width: 1080, height: 1920},
};

export const COLORS = {
	text: '#FBF7EF',
	shadow: 'rgba(10, 20, 35, 0.45)',
};

export const FONTS = {
	title: '"Cormorant Garamond", Georgia, serif',
	subtitle: '"Montserrat", "Helvetica Neue", Arial, sans-serif',
};
