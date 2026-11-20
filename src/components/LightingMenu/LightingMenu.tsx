import { FC, useState } from "react";
import { useVRStore, VRTransition } from "../../stores/useVRStore";
import { Lightbulb } from "lucide-react";

const LightingMenu: FC = () => {
	const vrPhase = useVRStore((state) => state.vrPhase);
	const [lightingMenuOpen, setLightingMenuOpen] = useState(false);

	if (vrPhase !== VRTransition.IDLE) return;

	return (
		<>
			<button className="lighting-menu-btn">
				<Lightbulb className="lighting-icon" size={24} />
			</button>
		</>
	);
};

export default LightingMenu;
