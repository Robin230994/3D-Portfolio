import { useEffect, useRef } from "react";

const useSoundEffect = (url: string, volume: number = 1) => {
	const audioRef = useRef<HTMLAudioElement | null>(null);

	useEffect(() => {
		const audio = new Audio(url);
		audioRef.current = audio;
		if (!audio) return;

		return () => {
			audio.pause();
			audio.currentTime = 0;
		};
	}, [url]);

	useEffect(() => {
		const audio = audioRef.current;
		if (!audio) return;
		audio.volume = Math.max(0, Math.min(1, volume));
	}, [volume]);

	const play = () => {
		const audio = audioRef.current;
		if (!audio) return;
		audio.currentTime = 0;
		audio.play().catch((error) => {
			console.error("Error playing sound effect:", error);
		});
	};

	const stop = () => {
		const audio = audioRef.current;
		if (!audio) return;
		audio.pause();
		audio.currentTime = 0;
	};

	return { play, stop };
};

export default useSoundEffect;
