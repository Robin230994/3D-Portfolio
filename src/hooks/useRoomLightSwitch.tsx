import { RefObject, useEffect, useRef } from "react";
import { Color, HemisphereLight, MeshStandardMaterial, PointLight, RectAreaLight } from "three";
import { useFrame } from "@react-three/fiber";

const useRoomLightSwitch = (activeLampColor: Color, activeLight: RefObject<PointLight | RectAreaLight | HemisphereLight | MeshStandardMaterial>) => {
	const targetCeilingColor = useRef(new Color(activeLampColor));

	useEffect(() => {
		targetCeilingColor.current.copy(activeLampColor);
	}, [activeLampColor]);

	useFrame((_, delta) => {
		if (!activeLight.current) return;
		if (activeLight.current instanceof MeshStandardMaterial) {
			activeLight.current.emissive.lerp(targetCeilingColor.current, 1 - Math.exp(-1 * delta));
			activeLight.current.color.lerp(targetCeilingColor.current, 1 - Math.exp(-1 * delta));
			return;
		}

		if (activeLight.current instanceof HemisphereLight) {
			activeLight.current.color.lerp(targetCeilingColor.current, 1 - Math.exp(-1 * delta));
			return;
		}
		activeLight.current.color.lerp(targetCeilingColor.current, 1 - Math.exp(-1 * delta));
	});

	return { activeLight };
};

export default useRoomLightSwitch;
