import { Mesh, MeshStandardMaterial, RectAreaLight, PositionalAudio as PositionalAudioThree } from "three";
import { CustomMeshProps } from "../../utils/Interfaces";
import { foundationMaterial } from "../../utils/Materials";
import { useCameraStore } from "../../stores/useCameraStore";
import { folder, useControls } from "leva";
import { MutableRefObject, useRef } from "react";
import { useRoomLightingStore } from "../../stores/useRoomLightingStore";

import PictureFrame from "../Targets/PictureFrame/PictureFrame";
import Window from "../Targets/Window/Window";
import PositionMarker from "../PositionMarker/PositionMarker";
import useRoomLightSwitch from "../../hooks/useRoomLightSwitch";
import useSoundEffect from "../../hooks/useSoundEffect";

type TFoundation = CustomMeshProps & {
	windowOpen: MutableRefObject<boolean>;
	outsideSoundRef: MutableRefObject<PositionalAudioThree | null>;
};

const Foundation: React.FC<TFoundation> = ({ name, nodes, windowOpen, outsideSoundRef }) => {
	const Foundation = nodes["foundation_t1"] as Mesh;
	const setCurrentCameraPlace = useCameraStore((state) => state.setCurrentCameraPlace);
	const activeCeilingColor = useRoomLightingStore((state) => state.activeCeilingColor);
	const ceilingLampBrightness = useRoomLightingStore((state) => state.ceilingLampBrightness);

	const ceilingLightMaterialRef = useRef<MeshStandardMaterial>(null);
	const ceilingLightRef = useRef<RectAreaLight>(null!);

	useRoomLightSwitch(activeCeilingColor, ceilingLightRef);
	useRoomLightSwitch(activeCeilingColor, ceilingLightMaterialRef);

	const { play: playCameraMoveSound } = useSoundEffect("/audio/soundeffects/camera-swoosh.mp3", 0.2);

	// useHelper(ceilingLightRef, RectAreaLightHelper, "#ff0000");

	const { ceilingLightPos, ceilingLightRot, ceilingLightWidth, ceilingLightHeight } = useControls("Lights", {
		Ceiling: folder(
			{
				ceilingLightPos: { value: { x: -0.6, y: 2.9, z: 0 }, step: 0.1 },
				ceilingLightRot: { value: { x: -Math.PI / 2, y: -Math.PI, z: 0 }, step: 0.1 },
				ceilingLightWidth: { value: 7, step: 0.01 },
				ceilingLightHeight: { value: 2, step: 0.01 },
				ceilingLightIntensity: { value: 2.5, step: 0.1 },
			},
			{ collapsed: true },
		),
	});

	return (
		<group name={name}>
			{/** Foundation */}
			<mesh geometry={Foundation.geometry} position={Foundation.position} material={foundationMaterial} scale={Foundation.scale} receiveShadow castShadow />

			{/** Emissive Ceiling lamp */}
			<mesh position={[0, 4.22, 0]}>
				<boxGeometry args={[2.48, 0.015, 0.98]} />
				<meshStandardMaterial ref={ceilingLightMaterialRef} color="#fff4df" emissive="#f4ac5a" emissiveIntensity={8} toneMapped={false} />
			</mesh>

			<rectAreaLight
				ref={ceilingLightRef}
				color="#f4ac5a"
				intensity={ceilingLampBrightness}
				position={[ceilingLightPos.x, ceilingLightPos.y, ceilingLightPos.z]}
				rotation={[ceilingLightRot.x, ceilingLightRot.y, ceilingLightRot.z]}
				width={ceilingLightWidth}
				height={ceilingLightHeight}
			/>

			{/** Window */}
			<Window name="Window" nodes={nodes} windowOpen={windowOpen} outsideSoundRef={outsideSoundRef} />

			{/** Picture Frame */}
			<PictureFrame name="PictureFrame" nodes={nodes} />

			<PositionMarker
				nodes={nodes}
				position={[1, 0.1, 0]}
				areaPosition={[1.5, 0.1, 0]}
				positionKey="IntroPoint"
				dispatch={() => {
					playCameraMoveSound();
					setCurrentCameraPlace("IntroPoint");
				}}
			/>

			<PositionMarker
				nodes={nodes}
				position={[-1.3, 0.1, -0.1]}
				areaPosition={[-2.5, 0.1, -0.2]}
				positionKey="RoomPointOne"
				dispatch={() => {
					playCameraMoveSound();
					setCurrentCameraPlace("RoomPointOne");
				}}
			/>

			<PositionMarker
				nodes={nodes}
				position={[2.2, 0.1, 0.4]}
				areaPosition={[5, 0.1, 1]}
				positionKey="RoomPointTwo"
				dispatch={() => {
					playCameraMoveSound();
					setCurrentCameraPlace("RoomPointTwo");
				}}
			/>
		</group>
	);
};

export default Foundation;
