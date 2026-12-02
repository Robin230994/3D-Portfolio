import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import PaintingBoardUI from "./PaintingBoardUI";
import useInteraction from "../../../hooks/useInteraction";
import { CustomMeshProps } from "../../../utils/Interfaces";
import { useFocusStore } from "../../../stores/useFocusStore";
import { Euler, Mesh, Vector3, Group, CanvasTexture } from "three";
import { useCameraStore } from "../../../stores/useCameraStore";
import { useControls } from "leva";
import { ThreeEvent, useFrame, useThree } from "@react-three/fiber";
import { ColorMixDefinition, ColorOption } from "../../../utils/Types";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import CloseLabel from "../../CloseLabel/CloseLabel";
import InteractionLabel from "../../InteractionLabel/InteractionLabel";
import usePaintingStore from "../../../stores/usePaintingStore";
import ColorMixOverlay from "./ColorMixOverlay";
import useSoundEffect from "../../../hooks/useSoundEffect";

const colorMixes: Record<string, ColorMixDefinition> = {
	"apple-green__black": { name: "Forest Ink" },
	"apple-green__cyan": { name: "Lagoon Green" },
	"apple-green__dark-green": { name: "Evergreen" },
	"apple-green__dusty-rose": { name: "Sage Bloom" },
	"apple-green__lichen": { name: "Spring Moss" },
	"apple-green__light-pink": { name: "Apple Blossom" },
	"apple-green__maroon": { name: "Olive Grove" },
	"apple-green__metallic-gold": { name: "Golden Pear" },
	"apple-green__russian-red": { name: "Autumn Leaf" },
	"apple-green__sandy-brown": { name: "Meadow Clay" },
	"apple-green__shadow-woods": { name: "Mossy Bark" },
	"apple-green__terracotta": { name: "Olive Terracotta" },
	"apple-green__ultramarine": { name: "Peacock Green" },
	"apple-green__white": { name: "Mint Cream" },

	black__cyan: { name: "Deep Teal" },
	"black__dark-green": { name: "Pine Shadow" },
	"black__dusty-rose": { name: "Plum Smoke" },
	black__lichen: { name: "Lichen Shadow" },
	"black__light-pink": { name: "Rose Charcoal" },
	black__maroon: { name: "Black Cherry" },
	"black__metallic-gold": { name: "Antique Bronze" },
	"black__russian-red": { name: "Oxblood" },
	"black__sandy-brown": { name: "Umber" },
	"black__shadow-woods": { name: "Espresso" },
	black__terracotta: { name: "Burnt Sienna" },
	black__ultramarine: { name: "Midnight Blue" },
	black__white: { name: "Slate Grey" },

	"cyan__dark-green": { name: "Jade" },
	"cyan__dusty-rose": { name: "Mauve Mist" },
	cyan__lichen: { name: "Sea Glass" },
	"cyan__light-pink": { name: "Cotton Candy" },
	cyan__maroon: { name: "Deep Turquoise" },
	"cyan__metallic-gold": { name: "Aqua Gold" },
	"cyan__russian-red": { name: "Mulberry Blue" },
	"cyan__sandy-brown": { name: "Coastal Sand" },
	"cyan__shadow-woods": { name: "Petrol" },
	cyan__terracotta: { name: "Coral Reef" },
	cyan__ultramarine: { name: "Azure" },
	cyan__white: { name: "Ice Blue" },

	"dark-green__dusty-rose": { name: "Eucalyptus Rose" },
	"dark-green__lichen": { name: "Woodland Moss" },
	"dark-green__light-pink": { name: "Blush Sage" },
	"dark-green__maroon": { name: "Burgundy Moss" },
	"dark-green__metallic-gold": { name: "Gilded Moss" },
	"dark-green__russian-red": { name: "Holly Berry" },
	"dark-green__sandy-brown": { name: "Olive Drab" },
	"dark-green__shadow-woods": { name: "Deep Forest" },
	"dark-green__terracotta": { name: "Fern Clay" },
	"dark-green__ultramarine": { name: "Blue Spruce" },
	"dark-green__white": { name: "Pistachio" },

	"dusty-rose__lichen": { name: "Vintage Sage" },
	"dusty-rose__light-pink": { name: "Rose Petal" },
	"dusty-rose__maroon": { name: "Mulberry" },
	"dusty-rose__metallic-gold": { name: "Rosé Gold" },
	"dusty-rose__russian-red": { name: "Raspberry" },
	"dusty-rose__sandy-brown": { name: "Desert Rose" },
	"dusty-rose__shadow-woods": { name: "Cocoa Rose" },
	"dusty-rose__terracotta": { name: "Clay Rose" },
	"dusty-rose__ultramarine": { name: "Dusky Violet" },
	"dusty-rose__white": { name: "Powder Pink" },

	"lichen__light-pink": { name: "Petal Moss" },
	lichen__maroon: { name: "Olive Wine" },
	"lichen__metallic-gold": { name: "Wheatfield" },
	"lichen__russian-red": { name: "Autumn Moss" },
	"lichen__sandy-brown": { name: "Dried Grass" },
	"lichen__shadow-woods": { name: "Mushroom" },
	lichen__terracotta: { name: "Desert Sage" },
	lichen__ultramarine: { name: "Dusty Blue" },
	lichen__white: { name: "Willow Cream" },

	"light-pink__maroon": { name: "Berry Blush" },
	"light-pink__metallic-gold": { name: "Champagne" },
	"light-pink__russian-red": { name: "Watermelon" },
	"light-pink__sandy-brown": { name: "Peach" },
	"light-pink__shadow-woods": { name: "Taupe Rose" },
	"light-pink__terracotta": { name: "Apricot" },
	"light-pink__ultramarine": { name: "Periwinkle" },
	"light-pink__white": { name: "Baby Pink" },

	"maroon__metallic-gold": { name: "Mahogany Gold" },
	"maroon__russian-red": { name: "Crimson Wine" },
	"maroon__sandy-brown": { name: "Chestnut" },
	"maroon__shadow-woods": { name: "Dark Cocoa" },
	maroon__terracotta: { name: "Brick Red" },
	maroon__ultramarine: { name: "Imperial Purple" },
	maroon__white: { name: "Dusty Mauve" },

	"metallic-gold__russian-red": { name: "Burnished Copper" },
	"metallic-gold__sandy-brown": { name: "Honey Ochre" },
	"metallic-gold__shadow-woods": { name: "Walnut Gold" },
	"metallic-gold__terracotta": { name: "Amber Clay" },
	"metallic-gold__ultramarine": { name: "Antique Sapphire" },
	"metallic-gold__white": { name: "Vanilla Cream" },

	"russian-red__sandy-brown": { name: "Paprika" },
	"russian-red__shadow-woods": { name: "Red Mahogany" },
	"russian-red__terracotta": { name: "Vermilion" },
	"russian-red__ultramarine": { name: "Royal Violet" },
	"russian-red__white": { name: "Coral Pink" },

	"sandy-brown__shadow-woods": { name: "Raw Umber" },
	"sandy-brown__terracotta": { name: "Terracotta Sand" },
	"sandy-brown__ultramarine": { name: "Stormy Blue" },
	"sandy-brown__white": { name: "Warm Ivory" },

	"shadow-woods__terracotta": { name: "Roasted Clay" },
	"shadow-woods__ultramarine": { name: "Indigo Brown" },
	"shadow-woods__white": { name: "Mushroom Cream" },

	terracotta__ultramarine: { name: "Smoky Violet" },
	terracotta__white: { name: "Peach Cream" },

	ultramarine__white: { name: "Cornflower" },
};

const getMixKey = (first: ColorOption, second: ColorOption) =>
	[first.id, second.id]
		.map((id) => id.toLowerCase())
		.sort()
		.join("__");

const mixHexColors = (firstHex: string, secondHex: string) => {
	const first = parseInt(firstHex, 16);
	const second = parseInt(secondHex, 16);

	const red = Math.round((((first >> 16) & 255) + ((second >> 16) & 255)) / 2);
	const green = Math.round((((first >> 8) & 255) + ((second >> 8) & 255)) / 2);
	const blue = Math.round(((first & 255) + (second & 255)) / 2);

	return [red, green, blue].map((channel) => channel.toString(16).padStart(2, "0")).join("");
};

const getMixedColor = (first: ColorOption, second: ColorOption): ColorOption => {
	const key = getMixKey(first, second);
	const definition = colorMixes[key];

	return {
		id: key,
		name: definition?.name,
		hexCode: mixHexColors(first.hexCode, second.hexCode),
	};
};

const PaintingBoard: React.FC<CustomMeshProps> = ({ name, nodes }) => {
	/** STATES */
	const [figureSelected, setFigureSelected] = useState<boolean>(false);
	const [brushPickedUp, setBrushPickedUp] = useState<boolean>(false);

	/** REFS */
	const paintingBoardRef = useRef<Mesh>(null);
	const brushRef = useRef<Mesh>(null);
	const activeFigureRef = useRef<Group>(null);

	const isRotatingFigure = useRef<boolean>(false);
	const isPainting = useRef<boolean>(false);
	const initialBrushPos = useRef<Vector3>(new Vector3());
	const initialBrushRot = useRef<Euler>(new Euler());
	const brushTargetWorld = useRef<Vector3>(new Vector3());
	const brushTargetLocal = useRef<Vector3>(new Vector3());

	/** HOOKS */
	const gl = useThree((state) => state.gl);
	const orbitControls = useThree((state) => state.controls as OrbitControlsImpl | undefined);

	const brushSize = usePaintingStore((state) => state.brushSize);
	const mixColorOne = usePaintingStore((state) => state.mixColorOne);
	const mixColorTwo = usePaintingStore((state) => state.mixColorTwo);
	const setMixColorOne = usePaintingStore((state) => state.setMixColorOne);
	const setMixColorTwo = usePaintingStore((state) => state.setMixColorTwo);
	const setMixedColor = usePaintingStore((state) => state.setMixedColor);

	const selectObjectFocus = useFocusStore((state) => state.selectObjectFocus);
	const setSelectObjectFocus = useFocusStore((state) => state.setSelectObjectFocus);

	const { play: playCameraMoveSound } = useSoundEffect("/audio/soundeffects/camera-swoosh.mp3", 0.2);
	const { play: playBrushSound, stop: stopBrushSound } = useSoundEffect("/audio/soundeffects/paint-brush.wav", 0.35);

	const cameraIsMoving = useCameraStore((state) => state.cameraIsMoving);

	const interaction = useInteraction({
		onClick: (event: ThreeEvent<MouseEvent>) => {
			if (!paintingBoardRef.current) return;
			if (event.object.name !== "Brush" && selectObjectFocus === null) {
				playCameraMoveSound();
			}
			setSelectObjectFocus({ name: name, object: paintingBoardRef.current });

			if (event.object.name === "Blacksmith") {
				if (event.delta > 4 || brushPickedUp) return;
				event.stopPropagation();
				setFigureSelected(!figureSelected);
			}
		},
	});
	const { backLabelPos, backLabelRot, interactionPickUpPos, interactionPickupRot, interactionHoverPosition } = useControls(
		"PaintingBoard",
		{
			backLabelPos: { value: { x: -0.08, y: 1.15, z: 1.67 }, step: 0.01 },
			backLabelRot: { value: { x: 1.56, y: 3.14, z: 0.1 }, step: 0.01 },
			interactionPickUpPos: { value: { x: -1.26, y: 1.19, z: 2.23 }, step: 0.01 },
			interactionPickupRot: { value: { x: -0, y: 2.42, z: 0.0 }, step: 0.01 },
			interactionHoverPosition: { value: { x: -0.8, y: 1.6, z: 2 }, step: 0.1 },
		},
		{ collapsed: true },
	);

	useEffect(() => {
		if (!brushRef.current) return;
		initialBrushPos.current = brushRef.current.position.clone();
		initialBrushRot.current = brushRef.current.rotation.clone();
	}, []);

	useEffect(() => {
		/** when brush is picked up remove cursor from document */
		gl.domElement.style.cursor = brushPickedUp ? "none" : "";
		return () => {
			gl.domElement.style.cursor = "";
		};
	}, [brushPickedUp, gl.domElement.style]);

	useFrame((_, delta) => {
		if (!brushRef.current || !brushRef.current.parent) return;

		if (brushPickedUp) {
			// Pointer hit points are in world space.
			// The brush position belongs to its parent group’s local space.
			brushTargetLocal.current.copy(brushTargetWorld.current);
			brushRef.current.parent.worldToLocal(brushTargetLocal.current);

			brushRef.current.position.lerp(brushTargetLocal.current, 1 - Math.exp(-18 * delta));
		} else {
			// brush is dropped -> return to original position and rotation
			brushRef.current.position.lerp(initialBrushPos.current, 1 - Math.exp(-18 * delta));
			brushRef.current.rotation.copy(initialBrushRot.current);
		}
	});

	/** FUNCTIONS */

	const dispatch = useCallback(() => {
		setSelectObjectFocus(null);
		setBrushPickedUp(false);
	}, [setSelectObjectFocus]);

	const handleBrushPointerMove = useCallback(
		(event: ThreeEvent<PointerEvent>) => {
			if (!brushPickedUp) return;
			const closestHit = event.intersections[0];

			// ignore all calls behind the figure to glue the brush to the figure itself
			if (!closestHit || event.object !== closestHit.object) return;

			brushTargetWorld.current.copy(event.point);
			if (closestHit.normal) {
				brushTargetWorld.current.addScaledVector(closestHit.normal, 0.002);
			}

			event.stopPropagation();
		},
		[brushPickedUp],
	);

	const startFigureRotation = useCallback(
		(event: ThreeEvent<PointerEvent>) => {
			if (brushPickedUp) return;

			event.stopPropagation();

			const target = event.target as (EventTarget & { setPointerCapture: (pointerId: number) => void }) | null;
			target?.setPointerCapture(event.pointerId);

			if (orbitControls) orbitControls.enabled = false;
			isRotatingFigure.current = true;
			setFigureSelected(true);
		},
		[brushPickedUp, orbitControls],
	);

	const rotateFigure = useCallback((event: ThreeEvent<PointerEvent>) => {
		if (!isRotatingFigure.current || !activeFigureRef.current) return;

		activeFigureRef.current.rotation.y += event.nativeEvent.movementX * 0.01;
	}, []);

	const stopFigureRotation = useCallback(
		(event: ThreeEvent<PointerEvent>) => {
			const target = event.target as
				| (EventTarget & {
						hasPointerCapture: (pointerId: number) => boolean;
						releasePointerCapture: (pointerId: number) => void;
				  })
				| null;

			if (target?.hasPointerCapture(event.pointerId)) {
				target.releasePointerCapture(event.pointerId);
			}

			isRotatingFigure.current = false;
			if (orbitControls) orbitControls.enabled = true;
		},
		[orbitControls],
	);

	const startPainting = useCallback(() => {
		isPainting.current = true;
	}, []);

	const paintFigure = useCallback(
		(event: ThreeEvent<PointerEvent>, paintContext: CanvasRenderingContext2D, paintTexture: CanvasTexture) => {
			if (!brushPickedUp || !event.uv) return;

			// First get the selected color from the store.
			const selectedColor = usePaintingStore.getState().selectedColor;
			if (!selectedColor) return;

			playBrushSound();

			const mixedColor = usePaintingStore.getState().mixedColor;

			// Limit the paintable area to the figures UVs
			const paintableX = event.uv.x * paintContext.canvas.width;
			const paintableY = event.uv.y * paintContext.canvas.height;

			// Set the color
			paintContext.fillStyle = mixedColor ? `#${mixedColor.hexCode}` : `#${selectedColor.hexCode}`;
			paintContext.beginPath();
			paintContext.arc(paintableX, paintableY, brushSize, 0, Math.PI * 2);
			paintContext.fill();
			paintTexture.needsUpdate = true;
		},
		[brushPickedUp, brushSize, playBrushSound],
	);

	const stopPainting = useCallback(() => {
		isPainting.current = false;
		stopBrushSound();
	}, [stopBrushSound]);

	const completeMixAnimation = () => {
		const mixedColor = getMixedColor(mixColorOne!, mixColorTwo!);
		setMixedColor(mixedColor);
		setMixColorOne(null);
		setMixColorTwo(null);
	};

	const uiComponentProps = useMemo(
		() => ({
			data: {
				myData: { name, nodes, selectObjectFocus, figureSelected, brushPickedUp, hovered: interaction.hovered },
			},
			functions: {
				myFunctions: {
					setBrushPickedUp,
					handleBrushPointerMove,
					startFigureRotation,
					rotateFigure,
					stopFigureRotation,
					startPainting,
					paintFigure,
					stopPainting,
					events: interaction.events,
				},
			},
			refs: { myRefs: { paintingBoardRef, brushRef, activeFigureRef } },
		}),
		[
			name,
			nodes,
			selectObjectFocus,
			figureSelected,
			brushPickedUp,
			interaction.hovered,
			interaction.events,
			handleBrushPointerMove,
			startFigureRotation,
			rotateFigure,
			stopFigureRotation,
			startPainting,
			paintFigure,
			stopPainting,
		],
	);
	return (
		<>
			<PaintingBoardUI props={uiComponentProps} />
			<ColorMixOverlay mixColorOne={mixColorOne} mixColorTwo={mixColorTwo} onComplete={() => completeMixAnimation()} />
			<CloseLabel
				labelPos={[backLabelPos.x, backLabelPos.y, backLabelPos.z]}
				labelRot={[backLabelRot.x, backLabelRot.y, backLabelRot.z]}
				scaleFactor={0.18}
				visible={!cameraIsMoving && selectObjectFocus?.name === name}
				dispatch={() => {
					playCameraMoveSound();
					dispatch();
				}}>
				x
			</CloseLabel>

			<InteractionLabel
				focusName={name}
				shortcut={1}
				label={brushPickedUp ? "Drop brush" : "Pick up brush"}
				position={[interactionPickUpPos.x, interactionPickUpPos.y, interactionPickUpPos.z]}
				rotation={[interactionPickupRot.x, interactionPickupRot.y, interactionPickupRot.z]}
				scale={0.6}
				staticCameraMovement
				onTrigger={() => {
					if (figureSelected) return;
					setBrushPickedUp(!brushPickedUp);
				}}
			/>

			<InteractionLabel
				focusName={name}
				hoveredObject={interaction.hovered}
				visibilityMode="hover"
				shortcut={1}
				scale={1.8}
				label={"Inspect"}
				position={[interactionHoverPosition.x, interactionHoverPosition.y, interactionHoverPosition.z]}
				onTrigger={() => {
					if (!paintingBoardRef.current) return;
					playCameraMoveSound();
					setSelectObjectFocus({ name: name, object: paintingBoardRef.current });
				}}
			/>
		</>
	);
};

export default PaintingBoard;
