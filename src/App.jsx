import { useState, useCallback } from "react";
import LoadingScreen from "./components/LoadingScreen/LoadingScreen";

export default function App() {
	const [loading, setLoading] = useState(true);
	const handleDone = useCallback(() => setLoading(false), []);

	return (
		<>
			{loading && <LoadingScreen onDone={handleDone} />}

			{/* Your main screen. Placeholder for now: */}
			<main
				style={{
					minHeight: "100vh",
					background: "#0a0a0a",
					color: "#fff",
					display: "grid",
					placeItems: "center",
				}}
			>
				<h1>Main Screen</h1>
			</main>
		</>
	);
}
