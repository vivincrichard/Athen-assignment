import axios from "axios";

export interface IFeedbackPayload {
  title: string;
  description: string;
  votes: number;
  sentiments: string;
}

export interface IFeedback {
  id: number;
  title: string;
  description: string;
  votes: number;
  createdAt: string;
  sentiments: string;
}

export interface IFeedbackList {
  list: IFeedback[];
}

const FEEDBACK_URL = "http://localhost:8080/v1/feedback";

export class FeedbackAPI {
  static fetchAll = async () => {
    const response = await axios.get<IFeedback[]>(`${FEEDBACK_URL}`);
    return response.data;
  };

  static fetchById = async (id: number) => {
    const response = await axios.get<IFeedback>(`${FEEDBACK_URL}/${id}`);
    return response.data;
  };

  static createFeedback = async (payload: IFeedbackPayload) => {
    const response = await axios.post<IFeedback>(`${FEEDBACK_URL}`, payload);
    return response.data;
  };

  static updateFeedback = async (id: number, payload: IFeedbackPayload) => {
    const response = await axios.put<IFeedback>(
      `${FEEDBACK_URL}/${id}`,
      payload
    );
    return response.data;
  };

  static deleteFeedback = async (id: number) => {
    const response = await axios.delete<IFeedback>(`${FEEDBACK_URL}/${id}`);
    return response.data;
  };
}
