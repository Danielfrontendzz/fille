import Quiz from "./Quiz.jsx";

function App() {
  return (
    <Quiz
      question="Какой язык используется для стилизации веб-страниц?"
      options={["Python", "CSS", "Java", "C++"]}
      correct={1}
    />
  );
}

export default App;
