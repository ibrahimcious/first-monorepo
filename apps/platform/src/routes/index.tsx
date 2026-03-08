import { createFileRoute, useRouter } from "@tanstack/react-router";
import { api } from "#/utils/api";
import { Button } from "@devscale/ui";
import { useState } from "react";

export const Route = createFileRoute("/")({
	component: App,
	loader: async () => {
		const res = await api.notes.$get();
		const notes = await res.json();
		return notes;
	},
});

function App() {
	const router = useRouter();
	const notes = Route.useLoaderData();
	const [noteContent, setNoteContent] = useState("");
	async function handleCreateNote() {
		const res = await api.notes.$post({
			json: {
				content: noteContent,
			},
		});
		const data = await res.json();
		console.log(data);
		router.invalidate();
	}
	return (
		<div>
			<form>
				<textarea onChange={(e) => setNoteContent(e.target.value)}></textarea>
				<Button onClick={handleCreateNote}>Save</Button>
			</form>
			<div>
				{notes.map((note) => {
					return <div key={note.id}>{note.content}</div>;
				})}
			</div>
		</div>
	);
}
