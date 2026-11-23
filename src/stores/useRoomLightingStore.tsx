import { Color } from "three";
import { create } from "zustand";

type RoomTheme = {
	Golden_Hour: ["#F4AC5A", "#F4AC5A"];
	Ocean_Breeze: ["#37B8D4", "#45D6A8"];
	Forest_Glow: ["#5FAE6B", "#A8D58A"];
	Violet_Haze: ["#6B3C9A", "#B17BE4"];
	Sunset_Bloom: ["#FF914D", "#E9647A"];
	Arctic_Calm: ["#BFDFFF", "#72B9E8"];
	Midnight_Neon: ["#43247A", "#087F99"];
	Aurora_Drift: ["#3ED4B2", "#7952CC"];
	Ember_Night: ["#F06A36", "#C53855"];
	Soft_Daylight: ["#FFF2DC", "#FFD9A6"];
};

interface IRoomLighting {
	lightMenuOpen: boolean;
	activeCeilingColor: Color;
	activeLEDColor: Color;
	toggleLightMenu: (open: boolean) => void;
	setCeilingColor: (color: Color) => void;
	setLEDColor: (color: Color) => void;
	setRoomColorTheme: (theme: RoomTheme) => void;
}

export const useRoomLightingStore = create<IRoomLighting>((set) => ({
	lightMenuOpen: false,
	activeCeilingColor: new Color("#f4ac5a"),
	activeLEDColor: new Color("#f4ac5a"),
	toggleLightMenu: (open) => set({ lightMenuOpen: !open }),
	setCeilingColor: (color) => set({ activeCeilingColor: color }),
	setLEDColor: (color) => set({ activeLEDColor: color }),
	setRoomColorTheme: (theme) =>
		set({
			activeCeilingColor: new Color(theme.Golden_Hour[0]),
			activeLEDColor: new Color(theme.Golden_Hour[1]),
		}),
}));
