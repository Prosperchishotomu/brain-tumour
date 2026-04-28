package com.braintumor.modelserver.dto;

import com.fasterxml.jackson.annotation.JsonProperty;

public class PredictionResponse {
    
    @JsonProperty("success")
    private boolean success;
    
    @JsonProperty("prediction")
    private double[] prediction;
    
    @JsonProperty("tumor_probability")
    private double tumorProbability;
    
    @JsonProperty("class_label")
    private String classLabel;
    
    @JsonProperty("confidence")
    private double confidence;
    
    @JsonProperty("message")
    private String message;

    public PredictionResponse() {
    }

    public PredictionResponse(boolean success, double[] prediction, double tumorProbability, 
                            String classLabel, double confidence, String message) {
        this.success = success;
        this.prediction = prediction;
        this.tumorProbability = tumorProbability;
        this.classLabel = classLabel;
        this.confidence = confidence;
        this.message = message;
    }

    public boolean isSuccess() {
        return success;
    }

    public void setSuccess(boolean success) {
        this.success = success;
    }

    public double[] getPrediction() {
        return prediction;
    }

    public void setPrediction(double[] prediction) {
        this.prediction = prediction;
    }

    public double getTumorProbability() {
        return tumorProbability;
    }

    public void setTumorProbability(double tumorProbability) {
        this.tumorProbability = tumorProbability;
    }

    public String getClassLabel() {
        return classLabel;
    }

    public void setClassLabel(String classLabel) {
        this.classLabel = classLabel;
    }

    public double getConfidence() {
        return confidence;
    }

    public void setConfidence(double confidence) {
        this.confidence = confidence;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }
}
