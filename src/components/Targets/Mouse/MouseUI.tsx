import React, { MutableRefObject, RefObject } from "react";
import { IUIComponentProps } from "../../../utils/Types";
import {
	ArrowHelper,
	DirectionalLight,
	DoubleSide,
	Group,
	Material,
	Matrix4,
	Mesh,
	PositionalAudio as PositionalAudioTHREE,
	ShaderMaterial,
	Vector3,
} from "three";
import { Detailed, PivotControls, PositionalAudio } from "@react-three/drei";
import { useFocusStore } from "../../../stores/useFocusStore";

interface MouseUIProps extends IUIComponentProps {
	props: {
		data: {
			myData: {
				name: string;
				nodes: { [key: string]: Mesh | DirectionalLight };
				ot7Material: Material | Material[];
				axisHelperVisible: boolean;
			};
		};
		functions: {
			myFunctions: {
				handleMouseDrag: (localMatrix: Matrix4) => void;
				setAxisHelperVisible: React.Dispatch<React.SetStateAction<boolean>>;
				handleVirtualWheel: (deltaY: number) => void;
				clickVirtualMouse: () => void;
			};
		};
		refs: {
			myRefs: {
				mouseRef: RefObject<Mesh>;
				mousePivotRef: RefObject<Group>;
				leftAxisArrowRef: RefObject<ArrowHelper>;
				rightAxisArrowRef: RefObject<ArrowHelper>;
				mouseAreaMaterialRef: RefObject<ShaderMaterial>;
				mouseIsDragging: MutableRefObject<boolean>;
				mouseAudioRef: RefObject<PositionalAudioTHREE>;
			};
		};
	};
}

const MOUSE_TRAVEL_X = [-0.15, 0.15];
const MOUSE_TRAVEL_Z = [-0.1, 0.1];

const MouseUI: React.FC<MouseUIProps> = ({ props }) => {
	const { myData } = props.data;
	const { myFunctions } = props.functions;
	const { myRefs } = props.refs;

	const { name, nodes, ot7Material, axisHelperVisible } = myData;
	const { handleMouseDrag, setAxisHelperVisible, handleVirtualWheel, clickVirtualMouse } = myFunctions;
	const { mouseRef, mousePivotRef, leftAxisArrowRef, rightAxisArrowRef, mouseAreaMaterialRef, mouseIsDragging, mouseAudioRef } = myRefs;

	const Mouse: Mesh = nodes["Mouse"] as Mesh;
	const MouseLP: Mesh = nodes["Mouse_LP"] as Mesh;

	const selectObjectFocus = useFocusStore((state) => state.selectObjectFocus);

	return (
		<group name={name}>
			<PivotControls
				enabled={selectObjectFocus !== null && selectObjectFocus.name === "Screen"}
				ref={mousePivotRef}
				anchor={[0, 0, 0]}
				activeAxes={[true, false, true]}
				scale={0.4}
				lineWidth={0.8}
				visible={false}
				translationLimits={[
					[MOUSE_TRAVEL_X[0], MOUSE_TRAVEL_X[1]],
					[0, 0],
					[MOUSE_TRAVEL_Z[0], MOUSE_TRAVEL_Z[1]],
				]}
				onDragStart={() => (mouseIsDragging.current = true)}
				onDrag={(localMatrix) => handleMouseDrag(localMatrix)}
				onDragEnd={() => (mouseIsDragging.current = false)}>
				<Detailed distances={[0, 1]}>
					<mesh
						ref={mouseRef}
						geometry={Mouse.geometry}
						position={Mouse.position}
						rotation={Mouse.rotation}
						scale={Mouse.scale}
						material={ot7Material}
						onPointerEnter={() => {
							if (selectObjectFocus !== null && selectObjectFocus.name === "Screen") {
								setAxisHelperVisible(true);
								document.body.style.cursor = "pointer";
							}
						}}
						onPointerLeave={() => {
							if (selectObjectFocus !== null && selectObjectFocus.name === "Screen") {
								setAxisHelperVisible(false);
								document.body.style.cursor = "default";
							}
						}}
						onWheel={(event) => {
							if (selectObjectFocus !== null && selectObjectFocus.name === "Screen") {
								event.stopPropagation();
								handleVirtualWheel(event.deltaY);
							}
						}}
						onClick={() => {
							if (selectObjectFocus !== null && selectObjectFocus.name === "Screen") {
								if (!mouseIsDragging.current) clickVirtualMouse();
							}
						}}>
						<PositionalAudio ref={mouseAudioRef} url="/audio/soundeffects/apple-mouse-click.mp3" distance={1} loop={false} />
					</mesh>

					<mesh geometry={MouseLP.geometry} position={MouseLP.position} rotation={MouseLP.rotation} scale={MouseLP.scale} material={ot7Material} />
				</Detailed>
				<group>
					<arrowHelper
						ref={leftAxisArrowRef}
						args={[new Vector3(-1, 0, 0), new Vector3(), 0.15, "#ff0000", 0.04, 0.025]}
						position={[Mouse.position.x - 0.05, Mouse.position.y, Mouse.position.z]}
						visible={axisHelperVisible}
					/>
					<arrowHelper
						ref={rightAxisArrowRef}
						args={[new Vector3(0, 0, -1), new Vector3(), 0.15, "#0000ff", 0.04, 0.025]}
						position={[Mouse.position.x, Mouse.position.y, Mouse.position.z - 0.1]}
						visible={axisHelperVisible}
					/>
				</group>
			</PivotControls>

			{/** area borders for visual feedback */}
			<mesh position={[Mouse.position.x, Mouse.position.y + 0.037, Mouse.position.z]} rotation={[-Math.PI / 2, 0, 0]}>
				<boxGeometry args={[0.4, 0.37, 0.1]} />
				<mouseAreaShaderMaterial ref={mouseAreaMaterialRef} transparent side={DoubleSide} depthWrite={false} />
			</mesh>
		</group>
	);
};

export default MouseUI;
