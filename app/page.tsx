'use client';

import Image from "next/image";
import { useActionState, useState } from "react";

import { fetchDetails } from './actions';

export default function Home() {

  const initialState = {
    result: "",
    error: "",
  };

  const [state, formAction, isPending] = useActionState(fetchDetails, initialState);

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center bg-white dark:bg-black sm:items-start py-10 px-10">
        <div className="flex flex-col my-4 items-center text-center sm:items-start sm:text-left">
          <h1 className="text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
            Upload an image here and click View Result.
          </h1>

        </div>
        <div className="flex flex-col my-6 text-base font-medium sm:flex-row">
          <form action={formAction}>
            <input
              className="cursor-pointer bg-black text-white border rounded-lg p-4 text-lg w-fit"
              id="file_input"
              name="file_input"
              type="file"
            />
            <div className='my-10'>
              <button
                type='submit'
                className='bg-lime-200 p-4 rounded-md cursor-pointer'
              >{isPending ? "Analysing...": "View Result"}</button>
            </div>

          </form>
        </div>
        {state.result && <p className="text-black">{state.result}</p>}
        {state.error && <p className="text-red-100">{state.error}</p>}
      </main>
    </div>
  );
}
