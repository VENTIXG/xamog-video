import {Composition, Folder} from 'remotion';
import {TravelFilm} from './TravelFilm';
import {TIMELINE} from './timeline';

export const RemotionRoot: React.FC = () => {
	return (
		<Folder name="Santorini">
			<Composition
				id="SantoriniLandscape"
				component={TravelFilm}
				durationInFrames={TIMELINE.totalFrames}
				fps={25}
				width={1920}
				height={1080}
				defaultProps={{format: 'landscape' as const}}
			/>
			<Composition
				id="SantoriniPortrait"
				component={TravelFilm}
				durationInFrames={TIMELINE.totalFrames}
				fps={25}
				width={1080}
				height={1920}
				defaultProps={{format: 'portrait' as const}}
			/>
		</Folder>
	);
};
