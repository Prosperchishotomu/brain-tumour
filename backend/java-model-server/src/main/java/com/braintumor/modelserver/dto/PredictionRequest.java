package com.braintumor.modelserver.dto;

import com.fasterxml.jackson.annotation.JsonProperty;

public class PredictionRequest {
    
    @JsonProperty("image")
    private float[] imageData;
    
    @JsonProperty("filename")
    private String filename;

    public PredictionRequest() {
    }

    public PredictionRequest(float[] imageData, String filename) {
        this.imageData = imageData;
        this.filename = filename;
    }

    public float[] getImageData() {
        return imageData;
    }

    public void setImageData(float[] imageData) {
        this.imageData = imageData;
    }

    public String getFilename() {
        return filename;
    }

    public void setFilename(String filename) {
        this.filename = filename;
    }
}
