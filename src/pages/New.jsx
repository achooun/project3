import { useNavigate } from "react-router";
import Button from "../components/Button";
import Header from "../components/Header";
import Editor from "../components/Editor";
import { useContext, useEffect } from "react";
import { DiaryDispatchContext } from "../contexts/DiaryContext";
import { setPageTitle } from "../util";

const New = () => {
  const { onCreate } = useContext(DiaryDispatchContext);
  const navigate = useNavigate();
  const goBack = () => navigate(-1);

  useEffect(() => {
    setPageTitle("새 일기 쓰기");
  }, []);

  const onSubmit = async (data) => {
    const { date, content, emotionId } = data;
    if (await onCreate(date, content, emotionId)) {
      navigate("/", { replace: true });
    }
  };

  return (
    <div>
      <Header
        title={"새 일기 쓰기"}
        leftChild={<Button text="< 뒤로 가기" onClick={goBack} />}
      />
      <Editor onSubmit={onSubmit} />
    </div>
  );
};

export default New;
