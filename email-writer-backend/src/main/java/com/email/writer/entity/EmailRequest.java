package com.email.writer.entity;

import lombok.Data;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;


@Getter
@Setter
public class EmailRequest {
    private String emailContent;

    private String tone;
}
