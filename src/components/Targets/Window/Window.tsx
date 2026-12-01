import React, { memo, MutableRefObject, useRef } from "react";
import WindowUI from "./WindowUI";
import useInteraction from "../../../hooks/useInteraction";
import { CustomMeshProps } from "../../../utils/Interfaces";
import { Mesh, PositionalAudio } from "three";
import { useFrame } from "@react-three/fiber";
import { useControls } from "leva";
import InteractionLabel from "../../InteractionLabel/InteractionLabel";

type TWindow = CustomMeshProps & {
	windowOpen: MutableRefObject<boolean>;
	outsideSoundRef: MutableRefObject<PositionalAudio | null>;
};

const moveTowards = (current: number, target: number, step: number) => {
	if (Math.abs(target - current) <= step) return target;
	return current + Math.sign(target - current) * step;
};

const Window: React.FC<TWindow> = ({ name, nodes, windowOpen, outsideSoundRef }) => {
	const windowRef = useRef<Mesh | null>(null);
	const windowHandleRef = useRef<Mesh | null>(null);
	const windowAudioRef = useRef<PositionalAudio>(null);

	const interaction = useInteraction({
		onClick: () => {
			toggleWindow();
		},
	});

	const toggleWindow = () => {
		if (windowAudioRef.current) {
			if (windowAudioRef.current.isPlaying) windowAudioRef.current.stop();
			windowAudioRef.current.setVolume(1);
			windowAudioRef.current.play();
		}

		windowOpen.current = !windowOpen.current;
		const outsideAudio = outsideSoundRef.current;
		if (!outsideAudio) return;
		if (windowOpen.current) {
			if (!outsideAudio.isPlaying) {
				outsideAudio.setVolume(10);
				outsideAudio.play();
			}
		} else {
			outsideAudio.stop();
		}
	};

	const { interactionLabelPos } = useControls(
		"Window",
		{
			interactionLabelPos: { value: { x: 8, y: 2.5, z: 1.0 }, step: 0.1 },
		},
		{ collapsed: true },
	);

	useFrame((_, delta) => {
		if (!windowRef.current || !windowHandleRef.current) return;

		const windowRotationStep = (0.15 / 1) * delta;
		const windowHandleRotationStep = (3.14 / 1) * delta;

		if (windowOpen.current) {
			// Open: turn the handle completely before moving the window.
			windowHandleRef.current.rotation.x = moveTowards(windowHandleRef.current.rotation.x, 3.14, windowHandleRotationStep);
			if (windowHandleRef.current.rotation.x === 3.14) {
				windowRef.current.rotation.z = moveTowards(windowRef.current.rotation.z, 0.15, windowRotationStep);
			}
			return;
		}

		// Close in reverse: close the window before returning the handle.
		windowRef.current.rotation.z = moveTowards(windowRef.current.rotation.z, 0, windowRotationStep);
		if (windowRef.current.rotation.z === 0) {
			windowHandleRef.current.rotation.x = moveTowards(windowHandleRef.current.rotation.x, 0, windowHandleRotationStep);
		}
	});

	const uiComponentProps = {
		data: {
			myData: { name, nodes, hovered: interaction.hovered },
		},
		functions: { myFunctions: { events: interaction.events } },
		refs: { myRefs: { windowRef, windowHandleRef, windowAudioRef } },
	};

	return (
		<>
			<WindowUI props={uiComponentProps} />
			<InteractionLabel
				focusName={name}
				hoveredObject={interaction.hovered}
				visibilityMode="hover"
				shortcut={1}
				scale={2}
				label={windowOpen.current ? "Close window" : "Open window"}
				position={[interactionLabelPos.x, interactionLabelPos.y, interactionLabelPos.z]}
				staticCameraMovement
				onTrigger={() => {
					toggleWindow();
				}}
			/>
		</>
	);
};

export default memo(Window);
