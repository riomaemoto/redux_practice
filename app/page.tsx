// app/page.tsx
"use client";

import { useSelector, useDispatch } from "react-redux";
import {
  increment,
  decrement,
  reset,
  incrementByAmount,
} from "@/features/counter/counterSlice";
import type { RootState } from "./store";

export default function Page() {
  // Redux state を取得
  const count = useSelector((state: RootState) => state.counter.value);
  // dispatch 関数
  const dispatch = useDispatch();

  return (
    <main className="flex flex-col items-center justify-center min-h-screen gap-4">
      <h1 className="text-2xl font-bold">Redux Counter Example</h1>

      {/* 現在のカウント */}
      <p className="text-4xl font-mono">{count}</p>

      {/* ボタンたち */}
      <div className="flex gap-2">
        <button
          onClick={() => dispatch(increment())}
          className="px-4 py-2 bg-blue-500 text-white rounded"
        >
          +1
        </button>
        <button
          onClick={() => dispatch(decrement())}
          className="px-4 py-2 bg-red-500 text-white rounded"
        >
          -1
        </button>
        <button
          onClick={() => dispatch(reset())}
          className="px-4 py-2 bg-gray-400 text-white rounded"
        >
          Reset
        </button>
        <button
          onClick={() => dispatch(incrementByAmount(5))}
          className="px-4 py-2 bg-green-500 text-white rounded"
        >
          +5
        </button>
      </div>
    </main>
  );
}
