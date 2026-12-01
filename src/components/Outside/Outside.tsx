import { Material, Mesh, PositionalAudio as PositionalAudioThree } from "three";
import { CustomMeshProps } from "../../utils/Interfaces";
import { MutableRefObject, useEffect } from "react";
import { PositionalAudio } from "@react-three/drei";

type TOutside = CustomMeshProps & {
	outsideSoundRef: MutableRefObject<PositionalAudioThree | null>;
};

const Outside: React.FC<TOutside> = ({ name, nodes, outsideSoundRef }) => {
	const Outside = nodes["outside"] as Mesh;
	const outsideMaterial = Outside.material as Material;

	useEffect(() => {
		outsideMaterial.alphaTest = 0.5;
	}, [outsideMaterial]);

	return (
		<group name={name}>
			<mesh geometry={Outside.geometry} position={Outside.position} rotation={Outside.rotation} scale={Outside.scale} material={outsideMaterial} />
			<PositionalAudio ref={outsideSoundRef} url="/audio/soundeffects/birds.mp3" distance={0.2} loop position={[11, 2, 0]} />
		</group>
	);
};

export default Outside;
