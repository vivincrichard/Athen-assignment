package com.athen_backend.dto;


import com.athen_backend.enums.Sentiments;
import jakarta.validation.constraints.NotNull;
import lombok.*;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class FeedbackDTO {

    @NotNull(message = "Title is Required")
    private String Title;

    @NotNull(message = "Description is Required")
    private String description;

    private Integer votes;

    private Sentiments sentiments;
}
