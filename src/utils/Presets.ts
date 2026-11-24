import { ISong } from "./Interfaces";
import { AnimationConfig, CameraInfo, ColorMixDefinition } from "./Types";

export const cameraPresets: Record<string, CameraInfo> = {
	IntroPoint: {
		position: [0.008, 1.06, -0.135],
		target: [1.01, 0.91, -0.12],
		azimuthal: -90.87,
		polar: 81.37,
		hdeg2rad: 180,
		vdeg2rad: 20,
	},
	RoomPointOne: {
		position: [-3.38, 1.202, 0.533],
		target: [-2.876, 1.042, -0.329],
		azimuthal: -30.32,
		polar: 80.89,
		hdeg2rad: 180,
		vdeg2rad: 20,
	},
	RoomPointTwo: {
		position: [2.962, 0.795, 1.772],
		target: [3.357, 0.701, 0.718],
		azimuthal: -20.53,
		polar: 85.2,
		hdeg2rad: 180,
		vdeg2rad: 20,
	},
	RoomPointThree: {
		position: [-3.82, 1.44, -0.88],
		target: [-5.15, 1.03, -0.9],
		azimuthal: 88.82,
		polar: 72.86,
		hdeg2rad: 5,
		vdeg2rad: 5,
	},
	RoomPointFour: {
		position: [-1.43, 0, -1.41],
		target: [-2.28, 0.4, 2.23],
		azimuthal: 175.98,
		polar: 75.3,
		hdeg2rad: 15,
		vdeg2rad: 5,
	},

	FCBox: {
		position: [0.04, 1.17, -1.27],
		target: [0.09, 0.32, -6.4],
		azimuthal: -0.6,
		polar: 80.6,
		hdeg2rad: 8,
		vdeg2rad: 2,
	},
	Musterbox: {
		position: [-3.72, 1.48, -1.4],
		target: [-3.57, 0.45, -5.33],
		azimuthal: -1.5,
		polar: 77.4,
		hdeg2rad: 10,
		vdeg2rad: 5,
	},
	OcculusQuest: {
		position: [2.93, 0.24, -0.75],
		target: [2.9, -1.9, -3.5],
		azimuthal: 0.8,
		polar: 52.1,
		hdeg2rad: 6,
		vdeg2rad: 2,
	},
	BambuLab: {
		position: [-3.75, 1.22, 0.6],
		target: [-3.83, -0.13, 4.04],
		azimuthal: 178.7,
		polar: 72,
		hdeg2rad: 2,
		vdeg2rad: 5,
	},
	Screen: {
		position: [5.3, 0.62, -0.4],
		target: [5.33, 0.3, -1.21],
		azimuthal: -2.04,
		polar: 68.67,
		hdeg2rad: 70,
		vdeg2rad: 15,
	},
	BillardTriangle: {
		position: [-6.07, 1.55, -2.07],
		target: [-8.71, 1.01, -2.02],
		azimuthal: 91.05,
		polar: 78.59,
		hdeg2rad: 10,
		vdeg2rad: 5,
	},
	Clock: {
		position: [1.76, 1.93, -2.46],
		target: [1.76, 1.85, -2.99],
		azimuthal: 0,
		polar: 90,
		hdeg2rad: 0,
		vdeg2rad: 0,
	},
	PictureFrame: {
		position: [0.98, 1.28, 2.15],
		target: [0.98, 1.28, 2.53],
		azimuthal: 181.4,
		polar: 87.5,
		hdeg2rad: 5,
		vdeg2rad: 5,
	},
	Window: {
		position: [6.08, 0.4, 0.02],
		target: [7.88, 0.43, 0.07],
		azimuthal: -91.62,
		polar: 90.92,
		hdeg2rad: 10,
		vdeg2rad: 8,
	},
	PaintingBoard: {
		position: [-1.48, 0.27, 1.21],
		target: [-1.49, -0.13, 1.92],
		azimuthal: 179.48,
		polar: 60.15,
		hdeg2rad: 15,
		vdeg2rad: 15,
	},
};

export const robbiPresets: Record<string, { position: [number, number, number]; rotation: [number, number, number] }> = {
	PosOne: {
		position: [7.18, 1.23, 0],
		rotation: [0, -1.46, 0],
	},
};

export const officeChairAnimationPresets: Record<string, AnimationConfig<"OfficeChair">> = {
	Idle: {
		action: "idle",
		options: {
			loop: true,
			loopCount: Infinity,
		},
	},
	ChairRotation: {
		action: "ChairRotation",
		options: {
			loop: false,
			loopCount: 1,
		},
	},
};

export const macbookAnimationPresets: Record<string, AnimationConfig<"MacbookTopSide">> = {
	MacbookOpen: {
		action: "MacbookOpen",
		options: {
			loop: false,
			loopCount: 1,
		},
	},
};

export const musterboxAnimationPresets: Record<string, AnimationConfig<"Musterbox">> = {
	Idle: {
		action: "Idle",
		options: {
			loop: true,
			loopCount: Infinity,
		},
	},
	MusterboxOpen: {
		action: "MusterboxOpen",
		options: {
			loop: false,
			loopCount: 1,
		},
	},
};

export const bambuLabAnimationPresets: Record<string, AnimationConfig<"BambuLab">> = {
	Idle: {
		action: "Idle",
		options: {
			loop: false,
			loopCount: 1,
		},
	},
	BambuOpen: {
		action: "BambuOpen",
		options: {
			loop: false,
			loopCount: 1,
		},
	},
	AMSOpen: {
		action: "AMSOpen",
		options: {
			loop: false,
			loopCount: 1,
		},
	},
};

export const robbiAnimationPresets: Record<string, AnimationConfig<"Robbi">> = {
	Idle: {
		action: "Idle",
		options: {
			loop: true,
			loopCount: Infinity,
		},
	},
	Idle02: {
		action: "Idle02",
		options: {
			loop: true,
			loopCount: Infinity,
		},
	},
	walk: {
		action: "walk",
		options: {
			loop: true,
			loopCount: Infinity,
		},
	},
	sit: {
		action: "sit",
		options: {
			loop: false,
			loopCount: 1,
		},
	},
	sitIdle: {
		action: "sit-idle",
		options: {
			loop: true,
			loopCount: Infinity,
		},
	},
	wave: {
		action: "wave",
		options: {
			loop: false,
			loopCount: 1,
		},
	},
};

export const songs: Array<ISong> = [
	{
		id: 1,
		title: "Lofi",
		file: "/music/lofi-chill.mp3",
	},
	{
		id: 2,
		title: "Blues",
		file: "/music/blues.mp3",
	},
];

export const ROOM_THEMES = {
	Golden_Hour: ["#F4AC5A", "#F4AC5A"],
	Ocean_Breeze: ["#37B8D4", "#45D6A8"],
	Forest_Glow: ["#5FAE6B", "#A8D58A"],
	Violet_Haze: ["#6B3C9A", "#B17BE4"],
	Sunset_Bloom: ["#FF914D", "#E9647A"],
	Arctic_Calm: ["#BFDFFF", "#72B9E8"],
	Midnight_Neon: ["#43247A", "#087F99"],
	Aurora_Drift: ["#3ED4B2", "#7952CC"],
	Ember_Night: ["#F06A36", "#C53855"],
	Soft_Daylight: ["#FFF2DC", "#FFD9A6"],
} as const;
