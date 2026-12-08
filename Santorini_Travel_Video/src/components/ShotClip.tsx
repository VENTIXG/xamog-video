import {colorCorrection} from '@remotion/effects/color-correction';
import {Video} from '@remotion/media';
import {AbsoluteFill, staticFile, useVideoConfig} from 'remotion';
import type {Format} from '../config';
import {softVignette} from '../effects/softVignette';
import type {Shot} from '../timeline';

/**
 * Ένα πλάνο πραγματικού βίντεο:
 * - γεμίζει τον καμβά (cover) χωρίς παραμόρφωση, με σημείο εστίασης ανά format
 * - Effect 1: χρωματική διόρθωση / grading (colorCorrection)
 * - Effect 2: διακριτικό vignette σε τοπία και ηλιοβασίλεμα
 */
export const ShotClip: React.FC<{shot: Shot; format: Format}> = ({
	shot,
	format,
}) => {
	const {width, height} = useVideoConfig();
	const f = shot.framing[format];

	// Ελάχιστη κλίμακα ώστε το βίντεο να καλύπτει όλο τον καμβά, × zoom
	const scale =
		Math.max(width / shot.sourceWidth, height / shot.sourceHeight) * f.zoom;
	const w = shot.sourceWidth * scale;
	const h = shot.sourceHeight * scale;
	const left = (width - w) * f.x;
	const top = (height - h) * f.y;

	const effects = [
		colorCorrection({
			exposure: shot.grade.exposure ?? 0,
			temperature: shot.grade.temperature ?? 0,
			tint: shot.grade.tint ?? 0,
			contrast: shot.grade.contrast ?? 1,
			saturation: shot.grade.saturation ?? 1,
			vibrance: shot.grade.vibrance ?? 0,
			highlights: shot.grade.highlights ?? 0,
			shadows: shot.grade.shadows ?? 0,
		}),
		...(shot.vignette > 0
			? [softVignette({amount: shot.vignette, radius: 0.5})]
			: []),
	];

	return (
		<AbsoluteFill style={{backgroundColor: 'black', overflow: 'hidden'}}>
			<Video
				name={shot.id}
				src={staticFile(shot.file)}
				trimBefore={shot.trimBefore}
				playbackRate={shot.playbackRate}
				muted
				objectFit="fill"
				effects={effects}
				style={{position: 'absolute', left, top, width: w, height: h}}
			/>
		</AbsoluteFill>
	);
};
