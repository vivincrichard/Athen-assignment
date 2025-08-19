package com.athen_backend.service;

import com.athen_backend.dto.FeedbackDTO;
import com.athen_backend.model.Feedback;

import java.util.List;

public interface FeedbackServiceInterface {

    Feedback createFeedback (FeedbackDTO feedbackDTO);
    List<Feedback> listFeedback ();
    Feedback updateFeedback (Long id,FeedbackDTO feedbackDTO);
    Feedback getFeedback (Long id);
    void deleteFeedback (Long id);

}
