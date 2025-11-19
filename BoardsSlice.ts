import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { IBoard } from "../../types";

type TBoardsState = {
  modalActive: boolean;
  boardArray: IBoard[];
};

const initialState: TBoardsState = {
  modalActive: false,
  boardArray: [],
};

const boardsSlice = createSlice({
  name: "boards",
  initialState,
  reducers: {
    setModalActive(state, action: PayloadAction<boolean>) {
      state.modalActive = action.payload;
    },
    setBoards(state, action: PayloadAction<IBoard[]>) {
      state.boardArray = action.payload;
    },
    addBoard(state, action: PayloadAction<IBoard>) {
      state.boardArray.push(action.payload);
    },
    removeBoard(state, action: PayloadAction<string>) {
      state.boardArray = state.boardArray.filter(
        (board) => board.boardId !== action.payload
      );
    },
  },
});

export const { setModalActive, setBoards, addBoard, removeBoard } =
  boardsSlice.actions;
export default boardsSlice.reducer;
