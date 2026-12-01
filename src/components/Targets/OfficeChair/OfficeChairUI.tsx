import React, { memo, useMemo } from "react";
import { IUIComponentProps } from "../../../utils/Types";
import { Group, Mesh } from "three";
import { DirectionalLight } from "three";
import { iot1Material, metalMaterial } from "../../../utils/Materials";
import { folder, useControls } from "leva";
import { Detailed, Outlines } from "@react-three/drei";
import { ThreeEvent } from "@react-three/fiber/dist/declarations/src/core/events";
import InstantiatedMesh from "../../InstanciatedMesh/InstantiatedMesh";

interface OfficeChairUIProps extends IUIComponentProps {
	props: {
		data: {
			myData: {
				name: string;
				nodes: { [key: string]: Mesh | Group | DirectionalLight };
				hovered: string | null;
			};
		};
		functions: {
			myFunctions: {
				events: {
					onPointerEnter: (e: ThreeEvent<PointerEvent>) => void;
					onPointerLeave: () => void;
					onClick: (e: ThreeEvent<MouseEvent>) => void;
				};
			};
		};
		refs: { myRefs: { upperChairRef: React.MutableRefObject<Group | null> } };
	};
}

const OfficeChairUI: React.FC<OfficeChairUIProps> = ({ props }) => {
	const { myData } = props.data;
	const { myFunctions } = props.functions;
	const { myRefs } = props.refs;

	const { name, nodes, hovered } = myData;
	const { events } = myFunctions;
	const { upperChairRef } = myRefs;

	const ChairRoot: Group = nodes["ChairRoot"] as Group;
	const UpperOfficeChair: Mesh = nodes["GamingChairUpper"] as Mesh;
	const UpperOfficeChairLP: Mesh = nodes["GamingChairUpper_LP"] as Mesh;
	const LowerOfficeChair: Mesh = nodes["GamingChairLower"] as Mesh;
	const ChairRoll: Mesh = nodes["ChairRoll"] as Mesh;

	const { positionFR, positionSR, positionTR, positionFTR, positionFTH, rotationFR, rotationSR, rotationTR, rotationFTR, rotationFTH } = useControls(
		"OfficeChair",
		{
			ChairRollsOfficeChair: folder(
				{
					positionFR: { value: { x: 5.33, y: 0.13, z: -0.59 }, step: 0.01 },
					positionSR: { value: { x: 5.85, y: 0.13, z: -0.85 }, step: 0.01 },
					positionTR: { value: { x: 6.26, y: 0.13, z: -0.43 }, step: 0.01 },
					positionFTR: { value: { x: 5.99, y: 0.13, z: 0.09 }, step: 0.01 },
					positionFTH: { value: { x: 5.41, y: 0.13, z: -0.01 }, step: 0.01 },
					rotationFR: { value: { x: 0, y: -1.18, z: 1.57 }, step: 0.01 },
					rotationSR: { value: { x: 0, y: -3.1, z: 1.57 }, step: 0.01 },
					rotationTR: { value: { x: 0, y: -5.23, z: 1.57 }, step: 0.01 },
					rotationFTR: { value: { x: 0, y: -5.23, z: 1.57 }, step: 0.01 },
					rotationFTH: { value: { x: 0, y: -7.35, z: 1.57 }, step: 0.01 },
				},
				{ collapsed: true },
			),
		},
		{ collapsed: true },
	);

	const chairRollInstances = useMemo(
		() => [
			{
				position: [positionFR.x, positionFR.y, positionFR.z] as [number, number, number],
				rotation: [rotationFR.x, rotationFR.y, rotationFR.z] as [number, number, number],
				scale: [ChairRoll.scale.x, ChairRoll.scale.y, ChairRoll.scale.z] as [number, number, number],
			},
			{
				position: [positionSR.x, positionSR.y, positionSR.z] as [number, number, number],
				rotation: [rotationSR.x, rotationSR.y, rotationSR.z] as [number, number, number],
				scale: [ChairRoll.scale.x, ChairRoll.scale.y, ChairRoll.scale.z] as [number, number, number],
			},
			{
				position: [positionTR.x, positionTR.y, positionTR.z] as [number, number, number],
				rotation: [rotationTR.x, rotationTR.y, rotationTR.z] as [number, number, number],
				scale: [ChairRoll.scale.x, ChairRoll.scale.y, ChairRoll.scale.z] as [number, number, number],
			},
			{
				position: [positionFTR.x, positionFTR.y, positionFTR.z] as [number, number, number],
				rotation: [rotationFTR.x, rotationFTR.y, rotationFTR.z] as [number, number, number],
				scale: [ChairRoll.scale.x, ChairRoll.scale.y, ChairRoll.scale.z] as [number, number, number],
			},
			{
				position: [positionFTH.x, positionFTH.y, positionFTH.z] as [number, number, number],
				rotation: [rotationFTH.x, rotationFTH.y, rotationFTH.z] as [number, number, number],
				scale: [ChairRoll.scale.x, ChairRoll.scale.y, ChairRoll.scale.z] as [number, number, number],
			},
		],
		[
			ChairRoll.scale.x,
			ChairRoll.scale.y,
			ChairRoll.scale.z,
			positionFR.x,
			positionFR.y,
			positionFR.z,
			positionFTH.x,
			positionFTH.y,
			positionFTH.z,
			positionFTR.x,
			positionFTR.y,
			positionFTR.z,
			positionSR.x,
			positionSR.y,
			positionSR.z,
			positionTR.x,
			positionTR.y,
			positionTR.z,
			rotationFR.x,
			rotationFR.y,
			rotationFR.z,
			rotationFTH.x,
			rotationFTH.y,
			rotationFTH.z,
			rotationFTR.x,
			rotationFTR.y,
			rotationFTR.z,
			rotationSR.x,
			rotationSR.y,
			rotationSR.z,
			rotationTR.x,
			rotationTR.y,
			rotationTR.z,
		],
	);

	return (
		<group name={name} {...events}>
			<group name="ChairRoot" ref={upperChairRef} position={ChairRoot.position} rotation={ChairRoot.rotation} scale={ChairRoot.scale}>
				<Detailed distances={[0, 4]}>
					<mesh name="GamingChairUpper" geometry={UpperOfficeChair.geometry} material={iot1Material} castShadow>
						<Outlines thickness={3} scale={hovered === "GamingChairUpper" ? 1 : 0} color="white" />
					</mesh>

					<mesh name="GamingChairUpper" geometry={UpperOfficeChairLP.geometry} material={iot1Material} castShadow>
						<Outlines thickness={3} scale={hovered === "GamingChairUpper" ? 1 : 0} color="white" />
					</mesh>
				</Detailed>
			</group>

			<mesh
				geometry={LowerOfficeChair.geometry}
				position={LowerOfficeChair.position}
				rotation={LowerOfficeChair.rotation}
				scale={LowerOfficeChair.scale}
				material={metalMaterial}
				castShadow
			/>

			{/** Chair roll instances */}
			<InstantiatedMesh name="Chair-Roll-Instances" geometry={ChairRoll.geometry} instance={chairRollInstances} material={iot1Material} shadows />
		</group>
	);
};

export default memo(OfficeChairUI);
