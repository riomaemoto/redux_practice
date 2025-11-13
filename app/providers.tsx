// app/providers.tsx
"use client";

import { Provider } from "react-redux";
import { store } from "./store";

export default function Providers({ children }: { children: React.ReactNode }) {
  // Provider でアプリ全体を store で包む 因みにプロップスで渡すのプロップスはstore=
  //の方のstore の事。｛｝内のstore はプロップスに入れた値。
  return <Provider store={store}>{children}</Provider>;
}

/* 
<Provider store={store}>
//        ━━━━━
//        props (プロップス)

Reactでの呼び方
props (プロップス) ← 最も一般的
properties (プロパティ) ← propsの正式名称
attributes (属性) ← HTML的な呼び方

違い（厳密には）
JavaScript/TypeScriptオブジェクト
const obj = {
  name: "太郎",  // name, age ← property (プロパティ)
  age: 20
}

React コンポーネント
<MyComponent name="太郎" age={20} />
//           ━━━━━       ━━━━
//           props (プロップス)
*/