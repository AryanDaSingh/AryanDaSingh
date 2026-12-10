'use client';

import { useState } from "react";

function MessagePanel({ text = "" }) {
	if (!text) return null;

	return (
		<p className="text-red-500 text-lg font-medium">{text}</p>
	);
}

export default function InputBox() {
	const [word, setWord] = useState('');
	const [savedWord, setSavedWord] = useState('');
	const [status, setStatus] = useState(null);
	const [loading, setLoading] = useState(false);

	const checkWord = async (e) => {
		e.preventDefault();
		const cleanWord = word.trim().toLowerCase();
		if (!cleanWord) return;

		setLoading(true);
		setStatus(null);

		try {
			const response = await fetch(
				`https://api.dictionaryapi.dev/api/v2/entries/en/${cleanWord}`
			);

			if (response.ok) {
				setSavedWord(cleanWord);
				setStatus('valid');
				setWord('');
			} else {
				setStatus('invalid');
			}
		} catch (error) {
			setStatus('error');
		} finally {
			setLoading(false);
		}
	};

	return (
		<div className="p-8 flex flex-col justify-center items-center">
			<MessagePanel
				text={status === 'invalid' ? `"${word}" is not a valid word.` : ""}
			/>
			<form onSubmit={checkWord} className="flex justify-center items-center">
				<input
					type="text"
					value={word}
					onChange={(e) => {
						setWord(e.target.value);
						if (status) setStatus(null);
					}}
					maxLength={5}
					minLength={5}
					required
					placeholder="Enter word"
					className="border-3 rounded-4xl p-4 m-3 text-xl"
				/>
				<button
					type="submit"
					disabled={loading}
					aria-label="Submit word"
					className="disabled:opacity-50"
				>
					<svg
						xmlns="http://w3.org"
						viewBox="0 0 24 24"
						fill="currentColor"
						className="size-10 cursor-pointer"
					>
						<path
							fillRule="evenodd"
							d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12Zm13.36-1.814a.75.75 0 1 0-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 0 0-1.06 1.06l2.25 2.25a.75.75 0 0 0 1.14-.094l3.75-5.25Z"
							clipRule="evenodd"
						/>
					</svg>
				</button>
			</form>
		</div>
	);
}
