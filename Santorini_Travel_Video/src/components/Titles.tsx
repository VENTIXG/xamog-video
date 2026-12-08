import '@fontsource/cormorant-garamond/400.css';
import '@fontsource/cormorant-garamond/500.css';
import '@fontsource/montserrat/500.css';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';
import {COLORS, FONTS, type Format} from '../config';

const fadeInOut = (
	frame: number,
	inStart: number,
	inEnd: number,
	outStart: number,
	outEnd: number,
) =>
	interpolate(frame, [inStart, inEnd, outStart, outEnd], [0, 1, 1, 0], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
		easing: Easing.inOut(Easing.ease),
	});

const textShadow = `0 2px 24px ${COLORS.shadow}, 0 1px 3px ${COLORS.shadow}`;

/** Εναρκτήριος τίτλος: SANTORINI / A Greek Escape (καρέ σχετικά με την αρχή). */
export const OpeningTitle: React.FC<{format: Format}> = ({format}) => {
	const frame = useCurrentFrame();
	const portrait = format === 'portrait';
	const titleOpacity = fadeInOut(frame, 15, 45, 125, 155);
	const subOpacity = fadeInOut(frame, 35, 65, 125, 155);
	const rise = interpolate(frame, [15, 60], [14, 0], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
		easing: Easing.out(Easing.cubic),
	});

	return (
		<>
			{/* Διακριτικό σκούρο φόντο για αναγνωσιμότητα πάνω σε φωτεινό footage */}
			<AbsoluteFill
				style={{
					opacity: titleOpacity,
					background: portrait
						? 'radial-gradient(ellipse 80% 16% at 50% 43%, rgba(8,16,28,0.45) 0%, rgba(8,16,28,0) 100%)'
						: 'radial-gradient(ellipse 46% 30% at 50% 50%, rgba(8,16,28,0.4) 0%, rgba(8,16,28,0) 100%)',
				}}
			/>
			<AbsoluteFill
				style={{
					justifyContent: 'center',
					alignItems: 'center',
					color: COLORS.text,
					textAlign: 'center',
					// Στο κάθετο λίγο πάνω από το κέντρο, μακριά από τα UI των εφαρμογών
					paddingBottom: portrait ? 260 : 0,
				}}
			>
				<div
					style={{
						fontFamily: FONTS.title,
						fontWeight: 500,
						fontSize: portrait ? 124 : 170,
						letterSpacing: portrait ? '0.16em' : '0.22em',
						// αντιστάθμιση του letter-spacing στο τελευταίο γράμμα
						marginRight: portrait ? '-0.16em' : '-0.22em',
						lineHeight: 1,
						opacity: titleOpacity,
						translate: `0 ${rise}px`,
						textShadow,
					}}
				>
					SANTORINI
				</div>
				<div
					style={{
						fontFamily: FONTS.subtitle,
						fontWeight: 500,
						fontSize: portrait ? 38 : 42,
						letterSpacing: '0.35em',
						marginRight: '-0.35em',
						textTransform: 'uppercase',
						marginTop: portrait ? 34 : 30,
						opacity: subOpacity,
						textShadow,
					}}
				>
					A Greek Escape
				</div>
			</AbsoluteFill>
		</>
	);
};

/** Τίτλος κλεισίματος: Santorini, Greece (καρέ σχετικά με την αρχή του). */
export const ClosingTitle: React.FC<{
	format: Format;
	durationInFrames: number;
}> = ({format, durationInFrames}) => {
	const frame = useCurrentFrame();
	const portrait = format === 'portrait';
	const opacity = fadeInOut(
		frame,
		0,
		30,
		durationInFrames - 30,
		durationInFrames - 8,
	);

	return (
		<>
			<AbsoluteFill
				style={{
					opacity,
					background: portrait
						? 'radial-gradient(ellipse 70% 9% at 50% 21.5%, rgba(8,16,28,0.3) 0%, rgba(8,16,28,0) 100%)'
						: 'linear-gradient(to top, rgba(8,16,28,0.45) 0%, rgba(8,16,28,0) 32%)',
				}}
			/>
			<AbsoluteFill
				style={{
					// Κάθετο: στον καθαρό ουρανό του ηλιοβασιλέματος · Οριζόντιο: κάτω
					justifyContent: portrait ? 'flex-start' : 'flex-end',
					alignItems: 'center',
					paddingTop: portrait ? 360 : 0,
					paddingBottom: portrait ? 0 : 110,
					color: COLORS.text,
				}}
			>
				<div
					style={{
						fontFamily: FONTS.title,
						fontWeight: 500,
						fontSize: portrait ? 96 : 84,
						letterSpacing: '0.08em',
						opacity,
						textShadow,
					}}
				>
					Santorini, Greece
				</div>
			</AbsoluteFill>
		</>
	);
};
