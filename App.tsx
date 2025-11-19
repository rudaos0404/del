import { useState } from "react";
import { appContainer, board, buttons } from "./APP.css";
import BoardList from "./components/BoardList/BoardList";
import { useTypedDispatch, useTypedSelector } from "./hooks/redux";
import { removeBoard } from "./store/slices/boardsSlice";

function App() {
  const dispatch = useTypedDispatch();
  const boardArray = useTypedSelector((state) => state.boards.boardArray);

  const [activeBoardId, setActiveBoardId] = useState<string>("board-0");

  const handleDeleteBoard = () => {
    if (!activeBoardId) return;

    const remainingBoards = boardArray.filter(
      (board) => board.boardId !== activeBoardId
    );
    const nextActiveId = remainingBoards[0]?.boardId ?? "";

    dispatch(removeBoard(activeBoardId));
    setActiveBoardId(nextActiveId);
  };

  return (
    <div className={appContainer}>
      <div className={board}>
        <BoardList
          activeBoardId={activeBoardId}
          setActiveBoardId={setActiveBoardId}
        />
      </div>

      <div className={buttons}>
        <button onClick={handleDeleteBoard}>이 게시판 삭제하기</button>
      </div>
    </div>
  );
}

export default App;
