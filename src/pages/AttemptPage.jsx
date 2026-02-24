import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {getQuestions,startAttempt,submitAttempt,saveResult} from "../Api/api";

import CandidateForm from "../components/CandidateForm";
import QuestionCard from "../components/QuestionCard";

export default function AttemptPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [candidate, setCandidate] = useState({ name: "", email: "" });
  const [answers, setAnswers] = useState({});
  const [attemptId, setAttemptId] = useState(null);

  useEffect(() => {
    getQuestions(id).then(res => setQuestions(res.data));
  }, [id]);

  const handleStart = async () => {
    const res = await startAttempt(candidate);
    setAttemptId(res.data.attemptId);
  };

  const handleAnswer = (questionId, option) => {
    setAnswers({
      ...answers,
      [questionId]: option
    });
  };

  const handleNext = () => {
    setCurrent(prev => prev + 1);
  };

  const handleSubmit = async () => {
    let score = 0;

    questions.forEach(q => {
      if (answers[q.id] === q.correctAnswer) {
        score += q.marks;
      }
    });

    await submitAttempt(attemptId, score);

    await saveResult({
      assessmentId: Number(id),
      candidateName: candidate.name,
      score
    });

    navigate(`/results/${id}`);
  };

  if (!attemptId) {
    return (
      <CandidateForm
        candidate={candidate}
        setCandidate={setCandidate}
        onStart={handleStart}
      />
    );
  }

  if (!questions.length) return <p>Loading...</p>;

  return (
    <QuestionCard
      question={questions[current]}
      current={current}
      total={questions.length}
      selectedAnswer={answers[questions[current].id]}
      onAnswer={handleAnswer}
      onNext={handleNext}
      onSubmit={handleSubmit}
      isLast={current === questions.length - 1}
    />
  );
}