import { Color } from "three";
import { create } from "zustand";
import { RoomTheme } from "../utils/Types";
import { ROOM_THEMES } from "../utils/Presets";

interface IRoomLighting {
	lightMenuOpen: boolean;
	activeCeilingColor: Color;
	activeLEDColor: Color;
	ceilingLampBrightness: number;
	ledLampBrightness: number;
	toggleLightMenu: (open: boolean) => void;
	setCeilingColor: (color: Color) => void;
	setLEDColor: (color: Color) => void;
	setCeilingLampBrightness: (brightness: number) => void;
	setLEDLampBrightness: (brightness: number) => void;
	setRoomColorTheme: (theme: RoomTheme) => void;
}

export const useRoomLightingStore = create<IRoomLighting>((set) => ({
	lightMenuOpen: false,
	activeCeilingColor: new Color("#F4AC5A"),
	activeLEDColor: new Color("#F4AC5A"),
	ceilingLampBrightness: 2.5,
	ledLampBrightness: 4.5,
	toggleLightMenu: (open) => set({ lightMenuOpen: !open }),
	setCeilingColor: (color) => set({ activeCeilingColor: color }),
	setLEDColor: (color) => set({ activeLEDColor: color }),
	setCeilingLampBrightness: (brightness) => set({ ceilingLampBrightness: brightness }),
	setLEDLampBrightness: (brightness) => set({ ledLampBrightness: brightness }),
	setRoomColorTheme: (theme) => {
		const [ceilingColor, ledColor] = ROOM_THEMES[theme];
		set({
			activeCeilingColor: new Color(ceilingColor),
			activeLEDColor: new Color(ledColor),
		});
	},
}));
