import './styles/App.css'
import BlurText from './components/blurtext.jsx';

function App()
{
  return (
		<div>
			<BlurText
				text="Hello, this website is still a work in progress."
				effect="blur"
				animateBy="words"
				direction="top"
				staggerFrom="start"
				trigger="view"
				delay={100}
				stepDuration={0.35}
				blur={10}
				distance={10}
				className="text-2xl mb-8"
				loop={false}
				loopDelay={2}
				focusOnHover={false}
			/>
		</div>
	);
}

export default App
