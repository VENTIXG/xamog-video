import type {
	TransitionPresentation,
	TransitionPresentationComponentProps,
} from '@remotion/transitions';
import {AbsoluteFill, interpolate} from 'remotion';

type Props = Record<string, never>;

/**
 * Dip to black: το εξερχόμενο πλάνο σβήνει σε μαύρο στο πρώτο μισό της
 * μετάβασης και το εισερχόμενο εμφανίζεται από το μαύρο στο δεύτερο μισό.
 */
const DipToBlackPresentation: React.FC<
	TransitionPresentationComponentProps<Props>
> = ({children, presentationDirection, presentationProgress}) => {
	const opacity =
		presentationDirection === 'exiting'
			? interpolate(presentationProgress, [0, 0.5], [1, 0], {
					extrapolateLeft: 'clamp',
					extrapolateRight: 'clamp',
				})
			: interpolate(presentationProgress, [0.5, 1], [0, 1], {
					extrapolateLeft: 'clamp',
					extrapolateRight: 'clamp',
				});

	// Χωρίς δικό του μαύρο φόντο: το μαύρο προέρχεται από το φόντο της σύνθεσης.
	// (Ένα αδιαφανές φόντο εδώ θα έκρυβε το προηγούμενο πλάνο όταν το ίδιο
	// πλάνο μπαίνει με dissolve και βγαίνει με dip to black.)
	return <AbsoluteFill style={{opacity}}>{children}</AbsoluteFill>;
};

export const dipToBlack = (): TransitionPresentation<Props> => ({
	component: DipToBlackPresentation,
	props: {},
});
