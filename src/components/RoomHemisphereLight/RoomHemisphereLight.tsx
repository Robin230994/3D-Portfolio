import { FC, useRef } from "react";
import { useRoomLightingStore } from "../../stores/useRoomLightingStore";
import { HemisphereLight } from "three";
import { folder, useControls } from "leva";

import useRoomLightSwitch from "../../hooks/useRoomLightSwitch";

const RoomHemisphereLight: FC = () => {
	const hemisphereLightRef = useRef<HemisphereLight>(null);

	const activeCeilingColor = useRoomLightingStore((state) => state.activeCeilingColor);
	useRoomLightSwitch(activeCeilingColor, hemisphereLightRef);

	const { hemisphereIntensity } = useControls(
		"Lights",
		{
			HemisphereLight: folder(
				{
					hemisphereIntensity: { value: 0.62, step: 0.01 },
				},
				{ collapsed: true },
			),
		},
		{ collapsed: true },
	);

	return <hemisphereLight ref={hemisphereLightRef} args={["#F4AC5A", "#625E59", hemisphereIntensity]} />;
};

export default RoomHemisphereLight;
