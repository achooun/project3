import { Route, Routes } from "react-router";
import "./App.css";
import Home from "./pages/Home";
import New from "./pages/New";
import Diary from "./pages/Diary";
import Edit from "./pages/Edit";
import { useEffect, useReducer, useRef, useState } from "react";
import { createDiary, deleteDiary, loadDiaries, updateDiary } from "./diaryStorage";
import {
  DiaryDispatchContext,
  DiaryStateContext,
} from "./contexts/DiaryContext";

function getDiaryInput(date, content, emotionId) {
  const timestamp = new Date(`${date}T00:00:00`).getTime();
  if (!Number.isFinite(timestamp)) throw new Error("Invalid diary date");
  return { date: timestamp, content, emotionId };
}

function reducer(state, action) {
  switch (action.type) {
    case "INIT":
      return action.data;
    case "CREATE": {
      return [action.data, ...state];
    }
    case "UPDATE":
      return state.map((it) =>
        String(it.id) === String(action.data.id) ? { ...action.data } : it
      );
    case "DELETE":
      return state.filter((it) =>
        String(it.id) !== String(action.targetId));
    default: {
      return state;
    }
  }
}

function App() {
  const [loadStatus, setLoadStatus] = useState("loading");
  const [data, dispatch] = useReducer(reducer, []);
  const isSaving = useRef(false);

  useEffect(() => {
    loadDiaries()
      .then((diaries) => {
        dispatch({ type: "INIT", data: diaries });
        setLoadStatus("loaded");
      })
      .catch((error) => {
        console.error(error);
        setLoadStatus("error");
      });
  }, []);

  const saveChange = async (save, errorMessage) => {
    if (isSaving.current) return false;
    isSaving.current = true;
    try {
      dispatch(await save());
      return true;
    } catch (error) {
      console.error(error);
      alert(errorMessage);
      return false;
    } finally {
      isSaving.current = false;
    }
  };

  const onCreate = (date, content, emotionId) =>
    saveChange(
      async () => ({
        type: "CREATE",
        data: await createDiary(getDiaryInput(date, content, emotionId)),
      }),
      "일기를 저장하지 못했습니다. 날짜를 확인한 뒤 다시 시도해 주세요.",
    );

  const onUpdate = (targetId, date, content, emotionId) =>
    saveChange(
      async () => ({
        type: "UPDATE",
        data: await updateDiary(targetId, getDiaryInput(date, content, emotionId)),
      }),
      "일기를 수정하지 못했습니다. 날짜를 확인한 뒤 다시 시도해 주세요.",
    );

  const onDelete = (targetId) =>
    saveChange(async () => {
      await deleteDiary(targetId);
      return { type: "DELETE", targetId };
    }, "일기를 삭제하지 못했습니다. 다시 시도해 주세요.");

  if (loadStatus === "error") {
    return (
      <div>
        <p role="alert">일기를 불러오지 못했습니다.</p>
        <button onClick={() => window.location.reload()}>다시 시도</button>
      </div>
    );
  }

  if (loadStatus === "loading") {
    return <div>데이터를 불러오는 중입니다</div>;
  } else {
    return (
      <DiaryStateContext value={data}>
        <DiaryDispatchContext
          value={{
            onCreate,
            onUpdate,
            onDelete,
          }}
        >
          <div className="App">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/new" element={<New />} />
              <Route path="/diary/:id" element={<Diary />} />
              <Route path="/edit/:id" element={<Edit />} />
            </Routes>
          </div>
        </DiaryDispatchContext>
      </DiaryStateContext>
    );
  }
}

export default App;
