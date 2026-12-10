'use client'

import { submitForm } from "@/app/actions";
import { useActionState, useState } from "react";

function MessagePanel() {
    return (
        <p>This is used to display extra info</p>
    );
}

export default function InputBox() {
    const [state, formAction, isPending] = useActionState(submitForm, null)

    return(
        <div className="p-8 flex flex-col justify-center items-center">
            <MessagePanel />
            <form
                action={formAction}
                className="flex justify-center items-center"
            >
                <input
                    type="text"
                    name="word"
                    maxLength="5"
                    minLength="5"
                    required
                    placeholder="Enter word"
                    className="border-3 rounded-4xl p-4 m-3 text-xl"
                />
                <button type="submit" disabled={isPending}>
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-10 cursor-pointer">
                        <path fillRule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12Zm13.36-1.814a.75.75 0 1 0-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 0 0-1.06 1.06l2.25 2.25a.75.75 0 0 0 1.14-.094l3.75-5.25Z" clipRule="evenodd" />
                    </svg>
                </button>
            </form>
        </div>
    );
}