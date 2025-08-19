package com.athen_backend.model;


import com.athen_backend.enums.Sentiments;
import jakarta.persistence.*;
import jakarta.validation.constraints.NotNull;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;

@Entity
@Data
@AllArgsConstructor
@NoArgsConstructor
public class Feedback {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotNull
    private String title;

    @NotNull
    private String description;

    private Integer votes;

    @CreationTimestamp
    private LocalDateTime createdAt;


    @Enumerated(EnumType.STRING)
    private Sentiments sentiment;
}
