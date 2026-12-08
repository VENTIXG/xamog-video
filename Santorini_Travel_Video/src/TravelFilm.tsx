import {
	linearTiming,
	type TransitionPresentation,
	TransitionSeries,
} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import {slide} from '@remotion/transitions/slide';
import React from 'react';
import {
	AbsoluteFill,
	Easing,
	interpolate,
	Sequence,
	useCurrentFrame,
	useVideoConfig,
} from 'remotion';
import {dipToBlack} from './components/dipToBlack';
import {ShotClip} from './components/ShotClip';
import {ClosingTitle, OpeningTitle} from './components/Titles';
import type {Format} from './config';
import {SHOTS, TIMELINE, type Shot} from './timeline';

export type TravelFilmProps = {
	format: Format;
};

const presentationFor = (
	kind: Shot['transitionOut']['kind'],
	// eslint-disable-next-line @typescript-eslint/no-explicit-any
): TransitionPresentation<any> => {
	switch (kind) {
		case 'crossDissolve':
			return fade();
		case 'slide':
			return slide({direction: 'from-right'});
		case 'dipToBlack':
			return dipToBlack();
		default:
			throw new Error(`No presentation for ${kind}`);
	}
};

const FINAL_FADE = 15;

/** Σύντομο fade-out σε μαύρο στα τελευταία καρέ του βίντεο. */
const FinalFade: React.FC = () => {
	const frame = useCurrentFrame();
	const {durationInFrames} = useVideoConfig();
	const opacity = interpolate(
		frame,
		[durationInFrames - FINAL_FADE, durationInFrames - 1],
		[0, 1],
		{
			extrapolateLeft: 'clamp',
			extrapolateRight: 'clamp',
			easing: Easing.in(Easing.ease),
		},
	);
	return <AbsoluteFill style={{backgroundColor: 'black', opacity}} />;
};

export const TravelFilm: React.FC<TravelFilmProps> = ({format}) => {
	const lastShot = TIMELINE.placed[TIMELINE.placed.length - 1];
	const closingFrom = lastShot.start + 40;
	const closingDuration = TIMELINE.totalFrames - closingFrom;

	return (
		<AbsoluteFill style={{backgroundColor: 'black'}}>
			<TransitionSeries name="Shots">
				{SHOTS.map((shot, i) => {
					const isLast = i === SHOTS.length - 1;
					const t = shot.transitionOut;
					return (
						<React.Fragment key={shot.id}>
							<TransitionSeries.Sequence
								name={shot.title}
								durationInFrames={shot.durationInFrames}
							>
								<ShotClip shot={shot} format={format} />
							</TransitionSeries.Sequence>
							{!isLast && t.kind !== 'cut' ? (
								<TransitionSeries.Transition
									presentation={presentationFor(t.kind)}
									timing={linearTiming({
										durationInFrames: t.durationInFrames,
										easing: Easing.inOut(Easing.ease),
									})}
								/>
							) : null}
						</React.Fragment>
					);
				})}
			</TransitionSeries>

			<Sequence name="Opening title" durationInFrames={170}>
				<OpeningTitle format={format} />
			</Sequence>
			<Sequence
				name="Closing title"
				from={closingFrom}
				durationInFrames={closingDuration}
			>
				<ClosingTitle format={format} durationInFrames={closingDuration} />
			</Sequence>
			<FinalFade />
		</AbsoluteFill>
	);
};
