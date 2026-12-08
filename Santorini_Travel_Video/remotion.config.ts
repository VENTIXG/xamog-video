import {Config} from '@remotion/cli/config';

Config.setRspack(true);
Config.setVideoImageFormat('jpeg');
Config.setOverwriteOutput(true);
// bt709 / limited range → yuv420p (χωρίς αυτό η έξοδος βγαίνει yuvj420p λόγω JPEG καρέ)
Config.setColorSpace('bt709');
Config.setDefaultPremountInSeconds(2);

// Τα effects χρειάζονται WebGL/WebGPU κατά το render.
// 'angle' για υπολογιστές με κάρτα γραφικών· σε Linux/headless χωρίς GPU
// χρησιμοποιήστε REMOTION_GL=vulkan (αλλιώς το colorCorrection βγάζει μαύρο).
type GlRenderer = Parameters<typeof Config.setChromiumOpenGlRenderer>[0];
Config.setChromiumOpenGlRenderer(
	(process.env.REMOTION_GL as GlRenderer | undefined) ?? 'angle',
);

// Σε περιβάλλον χωρίς πρόσβαση στο remotion.media ορίστε έναν τοπικό Chromium:
// REMOTION_BROWSER=/path/to/chrome-headless-shell
if (process.env.REMOTION_BROWSER) {
	Config.setBrowserExecutable(process.env.REMOTION_BROWSER);
}
