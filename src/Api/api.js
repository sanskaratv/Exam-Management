import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8080"
});

export const getAssessments = () => API.get("/assessments");

export const getQuestions = (assessmentId) =>
  API.get(`/questions?assessmentId=${assessmentId}`);

export const startAttempt = async (candidate) => {
  return {
    data: {
      attemptId: Math.floor(Math.random() * 1000),
      status: "STARTED"
    }
  };
};

export const submitAttempt = async (attemptId, score) => {
  return {
    data: {
      attemptId,
      score,
      status: "SUBMITTED"
    }
  };
};

export const getResults = (assessmentId) =>
  API.get(`/results?assessmentId=${assessmentId}`);

export const saveResult = (data) =>
  API.post("/results", data);