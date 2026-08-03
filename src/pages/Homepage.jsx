import Navbar from '../components/layout/Navbar';
import HeroLeft from '../components/sections/HeroLeft';
import HeroRight from '../components/sections/HeroRight';
import SectionContainer from '../components/common/SectionContainer';
import Reviews from '../components/common/Reviews';

export default function Homepage() {
	return (
		<div className="theme-page h-screen w-full overflow-y-scroll">
			<Navbar />
			<SectionContainer className="theme-content flex gap-6 items-center justify-between pb-20 mt-12 md:mt-24">
				<HeroLeft />
				<HeroRight />
			</SectionContainer>
			
		</div>
	);
}
