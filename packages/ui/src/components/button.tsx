import type * as React from "react";

interface ButtonProps {
	children: React.ReactNode;
	onClick?: () => void;
}
export const Button = (props: ButtonProps) => {
	return (
		<button
			className="bg-amber-500 p-2 rounded-lg"
			onClick={props.onClick}
			type="button"
		>
			{props.children}
		</button>
	);
};
