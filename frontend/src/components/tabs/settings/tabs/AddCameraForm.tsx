import { Button, TextField, Stack } from "@mui/material";
import { useState } from "react";
import { api, baseURL } from "@api/axios";
import type { ICamera } from "@interfaces/camera.interface";

interface Props {
	onAdded: (cam: ICamera) => void;
}

export default function AddCameraForm({ onAdded }: Props) {
	const [name, setName] = useState("");
	const [rtsp, setRtsp] = useState("");

	const submit = async () => {
		if (name.trim() === "" || rtsp.trim() === "") return;

		const res = await api.post(`${baseURL}/cameras`, {
			name,
			rtsp,
		});

		onAdded(res.data);

		setName("");
		setRtsp("");
	};

	return (
		<Stack spacing={2} width={300}>
			<p
				style={{
					marginTop: 0,
					marginBottom: 10,
					fontSize: 18,
					fontWeight: "bold",
				}}
			>
				Добавить IP камеру
			</p>

			<TextField
				label="Название камеры"
				value={name}
				onChange={(e) => setName(e.target.value)}
			/>

			<TextField
				label="RTSP URL"
				value={rtsp}
				onChange={(e) => setRtsp(e.target.value)}
				placeholder="rtsp://user:pass@ip:554/stream"
			/>

			<button
				onClick={submit}
				style={{
					padding: "8px 16px",
					backgroundColor: "#007bff",
					color: "white",
					border: "none",
					borderRadius: 4,
					cursor: "pointer",
				}}
			>
				Добавить камеру
			</button>
		</Stack>
	);
}
