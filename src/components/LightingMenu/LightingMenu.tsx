import { CSSProperties, FC, useEffect, useRef, useState } from "react";
import { useVRStore, VRTransition } from "../../stores/useVRStore";
import { Lightbulb, Sun } from "lucide-react";
import { useRoomLightingStore } from "../../stores/useRoomLightingStore";
import { Color } from "three";

const selectableColors = ["#F4AC5A", "#FFF2DC", "#3ED4B2", "#37B8D4", "#43247A", "#C53855"];

const LightingMenu: FC = () => {
	const vrPhase = useVRStore((state) => state.vrPhase);
	const lightMenuOpen = useRoomLightingStore((state) => state.lightMenuOpen);
	const activeCeilingColor = useRoomLightingStore((state) => state.activeCeilingColor);
	const activeLEDColor = useRoomLightingStore((state) => state.activeLEDColor);
	const ceilingLampBrightness = useRoomLightingStore((state) => state.ceilingLampBrightness);
	const ledLampBrightness = useRoomLightingStore((state) => state.ledLampBrightness);
	const setCeilingColor = useRoomLightingStore((state) => state.setCeilingColor);
	const setLEDColor = useRoomLightingStore((state) => state.setLEDColor);
	const setCeilingLampBrightness = useRoomLightingStore((state) => state.setCeilingLampBrightness);
	const setLEDLampBrightness = useRoomLightingStore((state) => state.setLEDLampBrightness);
	const setRoomColorTheme = useRoomLightingStore((state) => state.setRoomColorTheme);
	const toggleLightMenu = useRoomLightingStore((state) => state.toggleLightMenu);

	const [renderMenu, setRenderMenu] = useState(lightMenuOpen);
	const [isClosing, setIsClosing] = useState(false);

	const ceilingProgress = ((ceilingLampBrightness - 1) / (5 - 1)) * 100;
	const ledProgress = ((ledLampBrightness - 1) / (5 - 1)) * 100;

	const moodsRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		if (lightMenuOpen) {
			setIsClosing(false);
			setRenderMenu(true);
			return;
		}

		if (!renderMenu) return;
		setIsClosing(true);
		const hideMenu = window.setTimeout(() => setRenderMenu(false), 1000);
		return () => window.clearTimeout(hideMenu);
	}, [lightMenuOpen, renderMenu]);

	useEffect(() => {
		const moods = moodsRef.current;
		if (!moods) return;

		let frameId = 0;
		let previousTime = 0;
		let virtualScrollLeft = moods.scrollLeft;
		let direction = 1;
		let pauseUntil = 0;
		let userIsScrolling = false;
		let resumeTimeout = 0;

		const pauseAutoScroll = () => {
			userIsScrolling = true;
			window.clearTimeout(resumeTimeout);

			resumeTimeout = window.setTimeout(() => {
				virtualScrollLeft = moods.scrollLeft;
				userIsScrolling = false;
			}, 1500);
		};

		const autoScroll = (time: number) => {
			const maxScrollLeft = moods.scrollWidth - moods.clientWidth;

			if (maxScrollLeft <= 0) {
				virtualScrollLeft = 0;
				moods.scrollLeft = 0;
			} else if (!userIsScrolling && previousTime && time >= pauseUntil) {
				const elapsedSeconds = (time - previousTime) / 1000;

				virtualScrollLeft += direction * elapsedSeconds * 12;
				moods.scrollLeft = virtualScrollLeft;

				if (direction === 1 && virtualScrollLeft >= maxScrollLeft) {
					virtualScrollLeft = maxScrollLeft;
					moods.scrollLeft = maxScrollLeft;
					direction = -1;
					pauseUntil = time + 1200;
				}

				if (direction === -1 && virtualScrollLeft <= 0) {
					virtualScrollLeft = 0;
					moods.scrollLeft = 0;
					direction = 1;
					pauseUntil = time + 1200;
				}
			}

			previousTime = time;
			frameId = window.requestAnimationFrame(autoScroll);
		};

		frameId = window.requestAnimationFrame(autoScroll);

		moods.addEventListener("wheel", pauseAutoScroll, { passive: true });
		moods.addEventListener("pointerdown", pauseAutoScroll);
		moods.addEventListener("touchstart", pauseAutoScroll, { passive: true });

		return () => {
			window.cancelAnimationFrame(frameId);
			window.clearTimeout(resumeTimeout);
			moods.removeEventListener("wheel", pauseAutoScroll);
			moods.removeEventListener("pointerdown", pauseAutoScroll);
			moods.removeEventListener("touchstart", pauseAutoScroll);
		};
	}, [renderMenu]);

	if (vrPhase !== VRTransition.IDLE) return;

	return (
		<>
			<button className="lighting-menu-btn" onClick={() => toggleLightMenu(lightMenuOpen)}>
				<Lightbulb className="lighting-icon" size={24} />
			</button>

			{renderMenu && (
				<div className={`lighting-menu ${isClosing ? "is-closing" : "is-opening"}`}>
					<section>
						<img className="ceiling-example" src="/images/LightingMenu/ceiling-pendant-lamp.png" />
						<h1>Room Lights</h1>
					</section>
					<div className="lighting-menu-divider"></div>
					<section>
						<span className="lighting-menu-heading">Ceiling Light</span>
						<div className="color-controls">
							<span>Color</span>
							<div className="lighting-menu-colors">
								{selectableColors.map((color) => {
									const convertedColor = new Color(color);

									return (
										<button
											key={color}
											className={`lighting-menu-color ${activeCeilingColor.equals(convertedColor) ? "active-color" : ""}`}
											style={
												{
													backgroundColor: color,
													"--swatch-color": color,
												} as CSSProperties
											}
											onClick={() => setCeilingColor(convertedColor)}
										/>
									);
								})}
							</div>
							<div className="lighting-menu-intensity">
								<Sun size={30} color="#888" />
								<input
									type="range"
									min={1}
									max={5}
									step={0.5}
									value={ceilingLampBrightness}
									onChange={(event) => setCeilingLampBrightness(Number(event.target.value))}
									style={{ "--progress": `${ceilingProgress}%` } as CSSProperties}
								/>
								<Sun size={30} color="#FFF2DC" />
							</div>
						</div>
					</section>
					<div className="lighting-menu-divider"></div>
					<section>
						<span className="lighting-menu-heading">Corner Light</span>
						<div className="color-controls">
							<span>Color</span>
							<div className="lighting-menu-colors">
								{selectableColors.map((color) => {
									const convertedColor = new Color(color);
									return (
										<button
											className={`lighting-menu-color ${activeLEDColor.equals(convertedColor) ? "active-color" : ""}`}
											style={{ backgroundColor: color, "--swatch-color": color } as CSSProperties}
											onClick={() => setLEDColor(convertedColor)}
										/>
									);
								})}
							</div>
							<div className="lighting-menu-intensity">
								<Sun size={30} color="#888" />
								<input
									type="range"
									min={1}
									max={5}
									step={0.5}
									value={ledLampBrightness}
									onChange={(event) => setLEDLampBrightness(Number(event.target.value))}
									style={{ "--progress": `${ledProgress}%` } as CSSProperties}
								/>
								<Sun size={30} color="#FFF2DC" />
							</div>
						</div>
					</section>
					<div className="lighting-menu-divider"></div>
					<section>
						<span className="lighting-menu-heading">Moods</span>
						<div ref={moodsRef} className="moods">
							<div className="mood" onClick={() => setRoomColorTheme("Golden_Hour")}>
								<img src="/images/LightingMenu/themes/golden-hour.png" />
								<p>Golden Hour</p>
							</div>

							<div className="mood" onClick={() => setRoomColorTheme("Ocean_Breeze")}>
								<img src="/images/LightingMenu/themes/ocean-breeze.png" />
								<p>Ocean Breeze</p>
							</div>

							<div className="mood" onClick={() => setRoomColorTheme("Forest_Glow")}>
								<img src="/images/LightingMenu/themes/forest-glow.png" />
								<p>Forest Glow</p>
							</div>

							<div className="mood" onClick={() => setRoomColorTheme("Violet_Haze")}>
								<img src="/images/LightingMenu/themes/violet-haze.png" />
								<p>Violet Haze</p>
							</div>

							<div className="mood" onClick={() => setRoomColorTheme("Sunset_Bloom")}>
								<img src="/images/LightingMenu/themes/sunset-bloom.png" />
								<p>Sunset Bloom</p>
							</div>

							<div className="mood" onClick={() => setRoomColorTheme("Arctic_Calm")}>
								<img src="/images/LightingMenu/themes/arctic-calm.png" />
								<p>Arctic Calm</p>
							</div>

							<div className="mood" onClick={() => setRoomColorTheme("Midnight_Neon")}>
								<img src="/images/LightingMenu/themes/midnight-neon.png" />
								<p>Midnight Neon</p>
							</div>

							<div className="mood" onClick={() => setRoomColorTheme("Aurora_Drift")}>
								<img src="/images/LightingMenu/themes/aurora-drift.png" />
								<p>Aurora Drift</p>
							</div>

							<div className="mood" onClick={() => setRoomColorTheme("Ember_Night")}>
								<img src="/images/LightingMenu/themes/ember-night.png" />
								<p>Ember Night</p>
							</div>

							<div className="mood" onClick={() => setRoomColorTheme("Soft_Daylight")}>
								<img src="/images/LightingMenu/themes/soft-daylight.png" />
								<p>Soft Daylight</p>
							</div>
						</div>
					</section>
				</div>
			)}
		</>
	);
};

export default LightingMenu;
