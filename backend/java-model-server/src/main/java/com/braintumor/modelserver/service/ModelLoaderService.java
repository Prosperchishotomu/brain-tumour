package com.braintumor.modelserver.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.deeplearning4j.nn.multilayer.MultiLayerNetwork;
import org.deeplearning4j.nn.conf.MultiLayerConfiguration;
import org.deeplearning4j.util.ModelSerializer;
import org.nd4j.linalg.api.ndarray.INDArray;
import org.nd4j.linalg.factory.Nd4j;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.deeplearning4j.nn.conf.NeuralNetConfiguration;
import org.deeplearning4j.nn.conf.inputs.InputType;
import org.deeplearning4j.nn.conf.layers.*;
import org.deeplearning4j.nn.api.OptimizationAlgorithm;
import org.deeplearning4j.nn.weights.WeightInit;
import org.nd4j.linalg.activations.Activation;
import org.nd4j.linalg.learning.config.Adam;
import org.nd4j.linalg.lossfunctions.LossFunctions;

import javax.annotation.PostConstruct;
import java.io.*;
import java.nio.file.Files;
import java.nio.file.Paths;

/**
 * Service for loading and managing the DeepLearning4j neural network model.
 * Optimized for Brain Tumor detection with support for native Zip and JSON formats.
 */
@Service
public class ModelLoaderService {

    private static final Logger logger = LoggerFactory.getLogger(ModelLoaderService.class);
    
    @Value("${model.config.path:configuration.json}")
    private String configPath;
    
    @Value("${model.weights.path:coefficients.bin}")
    private String weightsPath;
    
    private MultiLayerNetwork model;
    private boolean isFallback = false;

    @PostConstruct
    public void init() {
        loadModel();
    }

    public synchronized void loadModel() {
        try {
            logger.info("Initializing Brain Tumor Diagnostic Engine...");

            // 1. Try to load from native DL4J zip model (Recommended)
            File zipModelFile = findFile("brain-tumor-model.zip");
            if (zipModelFile != null) {
                if (tryLoadZip(zipModelFile)) return;
            }

            // 2. Try to load from configuration JSON + weights binary
            File configFile = findFile(configPath);
            File weightsFile = findFile(weightsPath);
            
            if (configFile != null && weightsFile != null) {
                if (tryLoadConfigAndWeights(configFile, weightsFile)) return;
            }

            // 3. Last resort - Fallback to random weights if absolutely necessary
            // (Note: This is strictly for system robustness, not for clinical use)
            loadFallbackModel();

        } catch (Exception e) {
            logger.error("CRITICAL: Failed to initialize model engine!", e);
            loadFallbackModel();
        }
    }

    private boolean tryLoadZip(File zipFile) {
        try {
            logger.info("Attempting native zip restoration: {}", zipFile.getAbsolutePath());
            model = ModelSerializer.restoreMultiLayerNetwork(zipFile);
            isFallback = false;
            logger.info("✓ SUCCESS: Trained model restored from native DL4J archive.");
            return true;
        } catch (Exception e) {
            logger.warn("Native zip restoration failed: {}. Continuing check...", e.getMessage());
            return false;
        }
    }

    private boolean tryLoadConfigAndWeights(File configFile, File weightsFile) {
        try {
            logger.info("Attempting restoration from JSON config and raw weights...");
            
            // Load Architecture with native DL4J restoration
            String jsonConfig = Files.readString(Paths.get(configFile.toURI()));
            MultiLayerConfiguration conf = MultiLayerConfiguration.fromJson(jsonConfig);
            
            model = new MultiLayerNetwork(conf);
            model.init();
            
            // Load Weights
            try (DataInputStream dis = new DataInputStream(new FileInputStream(weightsFile))) {
                INDArray params = Nd4j.read(dis);
                
                if (params.length() != model.numParams()) {
                    throw new RuntimeException("Weight size mismatch! Expected " + model.numParams() + " but got " + params.length());
                }
                
                model.setParameters(params);
                isFallback = false;
                logger.info("✓ SUCCESS: Model architecture and trained weights synchronized.");
                return true;
            }
        } catch (Exception e) {
            logger.warn("Config/Weights restoration failed: {}", e.getMessage());
            return false;
        }
    }

    private void loadFallbackModel() {
        logger.warn("⚠ SYSTEM ALERT: No valid trained model found. Building discovery architecture from user specification...");
        
        int height = 128;
        int width = 128;
        int channels = 3;
        int numClasses = 4;

        try {
            MultiLayerConfiguration conf = new NeuralNetConfiguration.Builder()
                .seed(123)
                .optimizationAlgo(OptimizationAlgorithm.STOCHASTIC_GRADIENT_DESCENT)
                .updater(new Adam(0.001))
                .weightInit(WeightInit.XAVIER)
                .list()
                .layer(0, new ConvolutionLayer.Builder(3, 3)
                        .nIn(channels).nOut(32).stride(1,1)
                        .activation(Activation.RELU)
                        .build())
                .layer(1, new SubsamplingLayer.Builder(SubsamplingLayer.PoolingType.MAX)
                        .kernelSize(2,2).stride(2,2)
                        .build())
                .layer(2, new ConvolutionLayer.Builder(3, 3)
                        .nOut(64).stride(1,1)
                        .activation(Activation.RELU)
                        .build())
                .layer(3, new SubsamplingLayer.Builder(SubsamplingLayer.PoolingType.MAX)
                        .kernelSize(2,2).stride(2,2)
                        .build())
                .layer(4, new ConvolutionLayer.Builder(3, 3)
                        .nOut(128).stride(1,1)
                        .activation(Activation.RELU)
                        .build())
                .layer(5, new SubsamplingLayer.Builder(SubsamplingLayer.PoolingType.MAX)
                        .kernelSize(2,2).stride(2,2)
                        .build())
                .layer(6, new DenseLayer.Builder()
                        .nOut(256)
                        .activation(Activation.RELU)
                        .dropOut(0.5)
                        .build())
                .layer(7, new OutputLayer.Builder(LossFunctions.LossFunction.NEGATIVELOGLIKELIHOOD)
                        .nOut(numClasses)
                        .activation(Activation.SOFTMAX)
                        .build())
                .setInputType(InputType.convolutional(height, width, channels))
                .build();

            model = new MultiLayerNetwork(conf);
            model.init();
            isFallback = true;
            logger.info("✓ Fallback architecture built successfully (Seed: 123, Input: 128x128x3)");
            
            // Try to load weights into the fallback architecture if available
            File weightsFile = findFile(weightsPath);
            if (weightsFile != null) {
                try (DataInputStream dis = new DataInputStream(new FileInputStream(weightsFile))) {
                    INDArray params = Nd4j.read(dis);
                    if (params.length() == model.numParams()) {
                        model.setParameters(params);
                        logger.info("✓ Trained weights loaded into fallback architecture!");
                    } else {
                        logger.warn("Weights size mismatch for fallback (Expected {}, Got {}). Using random initialization.", 
                            model.numParams(), params.length());
                    }
                }
            }
        } catch (Exception e) {
            logger.error("Failed to build fallback architecture:", e);
            model = null;
            isFallback = true;
        }
    }

    private File findFile(String path) {
        if (path == null) return null;

        String[] searchPaths = {
            path,
            "brain-tumor-model/" + path,
            "backend/java-model-server/" + path,
            "backend/java-model-server/brain-tumor-model/" + path
        };

        for (String searchPath : searchPaths) {
            File file = new File(searchPath);
            if (file.exists() && file.isFile()) {
                logger.info("Found component: {}", file.getAbsolutePath());
                return file;
            }
        }
        return null;
    }

    public MultiLayerNetwork getModel() {
        return model;
    }

    public boolean isModelLoaded() {
        return model != null && !isFallback;
    }

    public double[] predict(float[] imageData) {
        if (model == null) {
            throw new RuntimeException("Engine not ready: No model loaded.");
        }
        
        try {
            // Input shape: [1, Channels, Height, Width] -> [1, 3, 128, 128]
            INDArray input = Nd4j.create(imageData, new int[]{1, 3, 128, 128}, 'c');
            
            // Forward pass
            INDArray output = model.output(input, false);
            
            // Results extraction
            double[] predictions = output.getRow(0).toDoubleVector();
            
            // Detailed diagnostic logging
            logger.debug("Raw Distribution: Glioma={} Meningioma={} NoTumor={} Pituitary={}", 
                predictions[0], predictions[1], predictions[2], predictions[3]);
            
            return predictions;
        } catch (Exception e) {
            logger.error("Inference process failed:", e);
            throw new RuntimeException("Prediction error: " + e.getMessage(), e);
        }
    }
}
