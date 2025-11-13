// features/counter/counterSlice.ts
    //このPayloadActionは外部からの引数を使いたい時は必ず必要。
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

// Slice作成
// name: モジュール名
// reducers: 状態を変更する関数たち
export const counterSlice = createSlice({
  //これら　name initialState reducers は決まった名前で変更不可。
  name: "counter",
  initialState: { value: 0 },
  reducers: {
    // increment　decrement　incrementByAmount などは自分で作った名前
    //stateは　initialState のことredux が自動的にそれをstate にして使える物。
    //なので実際は increment: (initialState {value: 0}) が渡されてる感じ。
    //だからinitialState は　state とするので、state.value で値使える感じ。
    increment: (state) => {
      state.value += 1; // Immer によりミューテーションOK
    },
    decrement: (state) => {
      state.value -= 1;
    },
    reset: (state) => {
      state.value = 0;
    },
    //このPayloadActionは外部からの引数を使いたい時は必ず必要。
    incrementByAmount: (state, action: PayloadAction<number>) => {
    /* コンポーネントで呼び出す時 dispatch(incrementByAmount(5))　5を渡す
    5の値が payload になる 
    Redux内部で自動的にactionオブジェクトが作られる
    {
     type: "counter/incrementByAmount",
     payload: 5  // ← ここに入る*/
      state.value += action.payload; // action.payload → 引数
    },
  },
});

// Action をエクスポート（dispatch用）
export const { increment, decrement, reset, incrementByAmount } =
  counterSlice.actions;
/*
// ① createSliceで counterSlice という変数名を作成
export const counterSlice = createSlice({...})

// ② ドット .actions でreducers の中で定義した処理達を取り出す
counterSlice.actions
// ↓ 中身
{
  increment: function() { ... },     // action creator
  decrement: function() { ... },     // action creator
  reset: function() { ... },         // action creator
}

// ③ 分割代入でそれらの定義名を分割代入で取り出して他のとこで使えるようにする。
export const { increment, decrement, reset } = counterSlice.actions;
*/

// Reducer をエクスポート（storeに登録用）　jotai でいうatom 状態管理するconfigureStore に設置するもの。
// これは変数名定義しないでexport してるのでimport 側で変数名決めてそのインポートした変数名をそのファイル内で使う！
export default counterSlice.reducer;// インポート側で名前決める。
// export const counter = counterSlice.reducer;
//↑これにすると、インポート側は必ず｛counter｝こうなる　
