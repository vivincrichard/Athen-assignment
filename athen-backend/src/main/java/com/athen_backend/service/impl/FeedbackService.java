package com.athen_backend.service.impl;

import com.athen_backend.dto.FeedbackDTO;
import com.athen_backend.exception.FeedbackNotFound;
import com.athen_backend.model.Feedback;
import com.athen_backend.repository.FeedbackRepository;
import com.athen_backend.service.FeedbackServiceInterface;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class FeedbackService implements FeedbackServiceInterface {

    @Autowired
    private final FeedbackRepository feedbackRepository;

    public FeedbackService(FeedbackRepository feedbackRepository) {
        this.feedbackRepository = feedbackRepository;
    }

    @Override
    public Feedback createFeedback (FeedbackDTO feedbackDTO) {
        Feedback feedback = new Feedback();

        feedback.setTitle(feedbackDTO.getTitle());
        feedback.setDescription(feedbackDTO.getDescription());
        feedback.setVotes(feedbackDTO.getVotes());
        feedback.setSentiment(feedbackDTO.getSentiments());

        return feedbackRepository.save(feedback);

    }

    @Override
    public List<Feedback> listFeedback() {
        return feedbackRepository.findAll();
    }

    @Override
    public Feedback getFeedback(Long id) {
        return feedbackRepository.findById(id).orElseThrow(() -> new FeedbackNotFound("Feedback Not Found"));
    }

    @Override
    public void deleteFeedback(Long id) {
        Feedback feedback = feedbackRepository.findById(id).orElseThrow(() -> new FeedbackNotFound("Feedback Not found"));
        feedbackRepository.deleteById(id);
    }

    @Override
    public Feedback updateFeedback(Long id, FeedbackDTO feedbackDTO) {
        return feedbackRepository.findById(id).map(feedback -> {
            feedback.setTitle(feedbackDTO.getTitle());
            feedback.setDescription(feedbackDTO.getDescription());
            feedback.setVotes(feedbackDTO.getVotes());
            feedback.setSentiment(feedbackDTO.getSentiments());

            return feedbackRepository.save(feedback);
        }).orElseThrow(() -> new FeedbackNotFound("Feedback Not found"));
    }


}
