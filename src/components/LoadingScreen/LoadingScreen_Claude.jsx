import { useEffect, useState } from "react";
import "./LoadingScreen_Claude.css";

export default function LoadingScreen({ onDone }) {
	const [progress, setProgress] = useState(0);
	const [stage, setStage] = useState(null); // null | "open" | "zoom"

	// Derived values: no state or effect needed
	const finished = progress >= 100;
	const phase = !finished ? "loading" : (stage ?? "stopped");
	const doorsOpen = phase === "open" || phase === "zoom";

	// Fake progress (swap for real asset loading later)
	useEffect(() => {
		if (finished) return;
		const id = setInterval(() => {
			setProgress(p => Math.min(p + Math.random() * 10, 100));
		}, 250);
		return () => clearInterval(id);
	}, [finished]);

	// Arrival sequence: setState only happens inside timer callbacks
	useEffect(() => {
		if (!finished) return;
		const timers = [
			setTimeout(() => setStage("open"), 1000), // doors start opening
			setTimeout(() => setStage("zoom"), 2200), // zoom into the doorway
			setTimeout(onDone, 3600), // unmount, reveal app
		];
		return () => timers.forEach(clearTimeout);
	}, [finished, onDone]);

	return (
		<div className={`loader ${phase} ${doorsOpen ? "doors-open" : ""}`}>
			<div className="scene">
				<div className="track" />

				<div className="train" style={{ "--p": progress }}>
					<div className="car">
						<div className="stripe" />
						<div className="win" />
						<div className="win" />
						<div className="door">
							<div className="panel left" />
							<div className="panel right" />
						</div>
						<div className="win" />
						<div className="win" />
					</div>
				</div>
			</div>

			<div className="hud">
				<span>LOADING {Math.floor(progress)}%</span>
				<div className="bar">
					<div className="fill" style={{ width: `${progress}%` }} />
				</div>
			</div>
		</div>
	);
}
