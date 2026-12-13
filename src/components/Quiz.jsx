import { useState } from "react";

export default function Quiz({ questions }) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [isFinished, setIsFinished] = useState(false);

  const answered = selectedAnswer !== null;
  const q = questions[currentQuestion];

  const handleSelectAnswer = (index) => {
    if (answered) return;
    setSelectedAnswer(index);
    if (index === q.correct) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentQuestion + 1 < questions.length) {
      setCurrentQuestion((prev) => prev + 1);
      setSelectedAnswer(null);
    } else {
      setIsFinished(true);
    }
  };

  const handleRestart = () => {
    setCurrentQuestion(0);
    setScore(0);
    setSelectedAnswer(null);
    setIsFinished(false);
  };

  const getResultMessage = () => {
    if (score === questions.length) {
      return "Gratulacje! Znasz wiele ciekawostek o ptakach! :3";
    }
    if (score >= questions.length * 0.7) {
      return "Świetny wynik! Wiesz naprawdę dużo o ptakach!";
    }
    if (score >= questions.length * 0.4) {
      return "Całkiem nieźle Ci poszło!";
    }
    return "Nie martw się! Spróbuj ponownie!";
  };

  return (
    <div id="bird-quiz">
      <h2>Quiz: Ciekawostki o ptakach</h2>

      {isFinished ? (
        <div className="result">
          <h3>To już wszystkie pytania!</h3>
          <p className="score">
            {score} / {questions.length} punktów
          </p>
          <p>Twój wynik: {Math.round((score / questions.length) * 100)}%</p>
          <p>{getResultMessage()}</p>
          <button type="button" className="main-button" onClick={handleRestart}>
            Zagraj ponownie
          </button>
        </div>
      ) : (
        <div id="quiz-content">
          <div className="progress">
            Pytanie {currentQuestion + 1} z {questions.length}
          </div>

          <h3>{q.question}</h3>

          <div id="answers">
            {q.answers.map((answer, index) => {
              let btnClass = "answer";
              if (answered) {
                if (index === q.correct) {
                  btnClass += " correct";
                } else if (index === selectedAnswer) {
                  btnClass += " wrong";
                }
              }

              return (
                <button
                  key={index}
                  type="button"
                  className={btnClass}
                  disabled={answered}
                  onClick={() => handleSelectAnswer(index)}
                >
                  {String.fromCharCode(65 + index)}. {answer}
                </button>
              );
            })}
          </div>

          {answered && (
            <>
              <div id="feedback" className="feedback">
                {selectedAnswer === q.correct ? (
                  <>
                    <strong>Brawo! Dobra odpowiedź!</strong>
                    <br />
                    {q.explanation}
                  </>
                ) : (
                  <>
                    <strong>Odpowiedź nieprawidłowa..</strong>
                    <br />
                    Prawidłowa odpowiedź: {q.answers[q.correct]}.
                    <br />
                    {q.explanation}
                  </>
                )}
              </div>

              <div id="next-container">
                <button type="button" className="main-button" onClick={handleNext}>
                  {currentQuestion === questions.length - 1
                    ? "Zobacz wynik"
                    : "Następne pytanie ->"}
                </button>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}