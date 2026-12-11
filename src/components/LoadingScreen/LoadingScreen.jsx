import { useEffect, useState } from "react";
import "./LoadingScreen.css";

export default function LoadingScreen({ onDone }) {
	const [progress, setProgress] = useState(0);

	const finished = progress >= 100;

	useEffect(() => {
		if (finished) return;
		const id = setInterval(() => {
			setProgress(p => Math.min(p + Math.random() * 10, 100));
		}, 250);
		return () => clearInterval(id);
	}, [finished]);

	useEffect(() => {
		if (!finished) return;
		const timers = [setTimeout(onDone, 3600)];
		return () => timers.forEach(clearTimeout);
	}, [finished, onDone]);

	return (
		<>
			<div className={`background ${finished ? "finish" : ""}`}>
				<div className="hud">
					<span className="hud-row">
						<div className="bar">
							<div className="fill" style={{ width: `${progress}%` }} />
						</div>
						<span>LOADING {Math.floor(progress)}%</span>
					</span>
				</div>
			</div>
		</>
	);
}
