// app/store.ts
"use client"; // クライアントコンポーネントとして実行

import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "@/features/counter/counterSlice";

// Reduxストアを作成
// reducer には全ての slice（状態モジュール）を登録する
//このstore はプロバイダーのプロップスとして渡す
export const store = configureStore({
  reducer: {
    counter: counterReducer,
  },
});

// 型定義（TypeScript用）
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
