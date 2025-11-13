(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/features/counter/counterSlice.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// features/counter/counterSlice.ts
//このPayloadActionは外部からの引数を使いたい時は必ず必要。
__turbopack_context__.s([
    "counterSlice",
    ()=>counterSlice,
    "decrement",
    ()=>decrement,
    "default",
    ()=>__TURBOPACK__default__export__,
    "increment",
    ()=>increment,
    "incrementByAmount",
    ()=>incrementByAmount,
    "reset",
    ()=>reset
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$reduxjs$2b$toolkit$40$2$2e$10$2e$1_rea_49bc1b5176741dda0e8dee78b0f473c1$2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@reduxjs+toolkit@2.10.1_rea_49bc1b5176741dda0e8dee78b0f473c1/node_modules/@reduxjs/toolkit/dist/redux-toolkit.modern.mjs [app-client] (ecmascript) <locals>");
;
const counterSlice = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$reduxjs$2b$toolkit$40$2$2e$10$2e$1_rea_49bc1b5176741dda0e8dee78b0f473c1$2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createSlice"])({
    //これら　name initialState reducers は決まった名前で変更不可。
    name: "counter",
    initialState: {
        value: 0
    },
    reducers: {
        // increment　decrement　incrementByAmount などは自分で作った名前
        //stateは　initialState のことredux が自動的にそれをstate にして使える物。
        //なので実際は increment: (initialState {value: 0}) が渡されてる感じ。
        //だからinitialState は　state とするので、state.value で値使える感じ。
        increment: (state)=>{
            state.value += 1; // Immer によりミューテーションOK
        },
        decrement: (state)=>{
            state.value -= 1;
        },
        reset: (state)=>{
            state.value = 0;
        },
        //このPayloadActionは外部からの引数を使いたい時は必ず必要。
        incrementByAmount: (state, action)=>{
            /* コンポーネントで呼び出す時 dispatch(incrementByAmount(5))　5を渡す
    5の値が payload になる 
    Redux内部で自動的にactionオブジェクトが作られる
    {
     type: "counter/incrementByAmount",
     payload: 5  // ← ここに入る*/ state.value += action.payload; // action.payload → 引数
        }
    }
});
const { increment, decrement, reset, incrementByAmount } = counterSlice.actions;
const __TURBOPACK__default__export__ = counterSlice.reducer;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
 // インポート側で名前決める。
 // export const counter = counterSlice.reducer;
 //↑これにすると、インポート側は必ず｛counter｝こうなる　
}),
"[project]/app/store.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// app/store.ts
__turbopack_context__.s([
    "store",
    ()=>store
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$reduxjs$2b$toolkit$40$2$2e$10$2e$1_rea_49bc1b5176741dda0e8dee78b0f473c1$2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@reduxjs+toolkit@2.10.1_rea_49bc1b5176741dda0e8dee78b0f473c1/node_modules/@reduxjs/toolkit/dist/redux-toolkit.modern.mjs [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$features$2f$counter$2f$counterSlice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/features/counter/counterSlice.ts [app-client] (ecmascript)");
"use client"; // クライアントコンポーネントとして実行
;
;
const store = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$reduxjs$2b$toolkit$40$2$2e$10$2e$1_rea_49bc1b5176741dda0e8dee78b0f473c1$2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["configureStore"])({
    reducer: {
        counter: __TURBOPACK__imported__module__$5b$project$5d2f$features$2f$counter$2f$counterSlice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
    }
});
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/app/providers.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// app/providers.tsx
__turbopack_context__.s([
    "default",
    ()=>Providers
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$2_$40$babel$2b$core$40$7$2e$2_ac612d167d9caedc69b237559ab43d82$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.2_@babel+core@7.2_ac612d167d9caedc69b237559ab43d82/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$redux$40$9$2e$2$2e$0_$40$types$2b$re_d9954410b612d65cd89b39f1bcecd00a$2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-redux@9.2.0_@types+re_d9954410b612d65cd89b39f1bcecd00a/node_modules/react-redux/dist/react-redux.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$store$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/store.ts [app-client] (ecmascript)");
"use client";
;
;
;
function Providers({ children }) {
    // Provider でアプリ全体を store で包む 因みにプロップスで渡すのプロップスはstore=
    //の方のstore の事。｛｝内のstore はプロップスに入れた値。
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$2_$40$babel$2b$core$40$7$2e$2_ac612d167d9caedc69b237559ab43d82$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$redux$40$9$2e$2$2e$0_$40$types$2b$re_d9954410b612d65cd89b39f1bcecd00a$2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Provider"], {
        store: __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$store$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["store"],
        children: children
    }, void 0, false, {
        fileName: "[project]/app/providers.tsx",
        lineNumber: 10,
        columnNumber: 10
    }, this);
} /* 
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
_c = Providers;
var _c;
__turbopack_context__.k.register(_c, "Providers");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=_d3869d61._.js.map