import React, { useRef } from "react";
import LogosUI from "./LogosUI";
import { CustomMeshProps } from "../../../utils/Interfaces";
import { Mesh } from "three/src/objects/Mesh.js";
import { useControls } from "leva";
import useInteraction from "../../../hooks/useInteraction";
import InteractionLabel from "../../InteractionLabel/InteractionLabel";

const Logos: React.FC<CustomMeshProps> = ({ name, nodes }) => {
	const interaction = useInteraction({
		onClick: (e) => {
			if (e.object.name === "LinkedInLogo") {
				window.open("https://www.linkedin.com/in/robin-dort-37348a231/", "_blank");
			} else if (e.object.name === "GitHubLogo") {
				window.open("https://github.com/Robin230994", "_blank", "noopener,noreferrer");
			}
		},
	});

	const linkedInLogoRef = useRef<Mesh>(null);
	const githubLogoRef = useRef<Mesh>(null);

	const { linkedIninteractionLabelPos, githubInteractionLabelPos } = useControls(
		"Logos",
		{
			linkedIninteractionLabelPos: { value: { x: 3.8, y: 3.7, z: -3.0 }, step: 0.1 },
			githubInteractionLabelPos: { value: { x: 4.7, y: 3.7, z: -3.0 }, step: 0.1 },
		},
		{ collapsed: true },
	);

	const uiComponentProps = {
		data: {
			myData: { name, nodes, hovered: interaction.hovered },
		},
		functions: {
			myFunctions: {
				events: interaction.events,
			},
		},
		refs: {
			myRefs: {
				linkedInLogoRef,
				githubLogoRef,
			},
		},
	};
	return (
		<>
			<LogosUI props={uiComponentProps} />
			<InteractionLabel
				focusName={"LinkedInLogo"}
				hoveredObject={interaction.hovered}
				visibilityMode="hover"
				shortcut={1}
				scale={2}
				label={"Visit me on LinkedIn"}
				position={[linkedIninteractionLabelPos.x, linkedIninteractionLabelPos.y, linkedIninteractionLabelPos.z]}
				staticCameraMovement={true}
				onTrigger={() => window.open("https://www.linkedin.com/in/robin-dort-37348a231/", "_blank", "noopener,noreferrer")}
			/>
			<InteractionLabel
				focusName={"GithubLogo"}
				hoveredObject={interaction.hovered}
				visibilityMode="hover"
				shortcut={2}
				scale={2}
				label={"Visit me on Github"}
				position={[githubInteractionLabelPos.x, githubInteractionLabelPos.y, githubInteractionLabelPos.z]}
				staticCameraMovement={true}
				onTrigger={() => window.open("https://github.com/RobinDort", "_blank", "noopener,noreferrer")}
			/>
		</>
	);
};

export default Logos;
