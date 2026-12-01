import { Material, Mesh } from "three";
import { CustomMeshProps } from "../../utils/Interfaces";
import { Outlines } from "@react-three/drei";
import { useMemo, useRef, useState } from "react";
import { useFocusStore } from "../../stores/useFocusStore";
import { useControls } from "leva";
import { useCameraStore } from "../../stores/useCameraStore";
import useInteraction from "../../hooks/useInteraction";
import CloseLabel from "../CloseLabel/CloseLabel";
import ScreenDesktop from "../Targets/ScreenDesktop/ScreenDesktop";
import Mouse from "../Targets/Mouse/Mouse";
import InteractionLabel from "../InteractionLabel/InteractionLabel";
import useSoundEffect from "../../hooks/useSoundEffect";

const ObjectT7: React.FC<CustomMeshProps> = ({ name, nodes }) => {
	const ObjectT8: Mesh = nodes["object_t8"] as Mesh;
	const ot7Material = ObjectT8.material as Material;

	// memoize to prevent Mouse from rerenders
	const mouseMaterials = useMemo(() => ({ ot7Material }), [ot7Material]);

	const ot7Ref = useRef<Mesh>(null);

	const setSelectObjectFocus = useFocusStore((state) => state.setSelectObjectFocus);
	const selectObjectFocus = useFocusStore((state) => state.selectObjectFocus);
	const cameraIsMoving = useCameraStore((state) => state.cameraIsMoving);

	const [screenVisible, setScreenVisible] = useState<boolean>(false);

	const { play: playCameraMoveSound } = useSoundEffect("/audio/soundeffects/camera-swoosh.mp3", 0.2);

	const interaction = useInteraction({
		onClick: () => {
			if (ot7Ref.current && selectObjectFocus?.name !== "Screen") {
				playCameraMoveSound();
				setSelectObjectFocus({ name: "Screen", object: ot7Ref.current });
				setScreenVisible(true);
			}
		},
	});

	const { backLabelPos, backLabelRot, interactionLabelPos } = useControls(
		"Screen",
		{
			backLabelPos: { value: { x: 0.6, y: -0.04, z: -0.4 }, step: 0.01 },
			backLabelRot: { value: { x: -Math.PI / 2, y: 0, z: 0 }, step: 0.01 },
			interactionLabelPos: { value: { x: 6, y: 2.6, z: -2.7 }, step: 0.1 },
		},
		{ collapsed: true },
	);

	return (
		<>
			<group name={name} {...interaction.events}>
				<mesh
					ref={ot7Ref}
					name={"Screen"}
					geometry={ObjectT8.geometry}
					position={ObjectT8.position}
					rotation={ObjectT8.rotation}
					material={ot7Material}
					scale={ObjectT8.scale}>
					<Outlines thickness={3} scale={interaction.hovered === "Screen" ? 1 : 0} color={"white"} />
					<CloseLabel
						labelPos={[backLabelPos.x, backLabelPos.y, backLabelPos.z]}
						labelRot={[backLabelRot.x, backLabelRot.y, backLabelRot.z]}
						visible={!cameraIsMoving && selectObjectFocus?.name === "Screen"}
						scaleFactor={0.3}
						dispatch={() => {
							playCameraMoveSound();
							setSelectObjectFocus(null);
							setScreenVisible(false);
						}}>
						x
					</CloseLabel>
					{screenVisible && <ScreenDesktop />}
				</mesh>
			</group>
			<Mouse name="Mouse" nodes={nodes} materials={mouseMaterials} />
			<InteractionLabel
				focusName={name}
				hoveredObject={interaction.hovered}
				visibilityMode="hover"
				shortcut={1}
				scale={2}
				label={"Inspect"}
				position={[interactionLabelPos.x, interactionLabelPos.y, interactionLabelPos.z]}
				onTrigger={() => {
					playCameraMoveSound();
					setSelectObjectFocus({ name: "Screen", object: ot7Ref.current! });
					setScreenVisible(true);
				}}
			/>
		</>
	);
};

export default ObjectT7;
