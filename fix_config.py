import json
import re

# Read the configuration
config_path = r'c:\Users\Professor\Desktop\brain-tumor-system\backend\java-model-server\brain-tumor-model\configuration.json'

with open(config_path, 'r') as f:
    config = json.load(f)

# Fix layer type IDs
layer_type_map = {
    'org.deeplearning4j.nn.conf.layers.ConvolutionLayer': 'convolution',
    'org.deeplearning4j.nn.conf.layers.SubsamplingLayer': 'subsampling',
    'org.deeplearning4j.nn.conf.layers.DenseLayer': 'dense',
    'org.deeplearning4j.nn.conf.layers.OutputLayer': 'output',
}

# Fix activation type IDs
activation_map = {
    'org.nd4j.linalg.activations.impl.ActivationReLU': 'relu',
    'org.nd4j.linalg.activations.impl.ActivationSoftmax': 'softmax',
}

# Fix weight init type IDs
weight_init_map = {
    'org.deeplearning4j.nn.weights.WeightInitXavier': 'Xavier',
}

# Fix updater type IDs
updater_map = {
    'org.nd4j.linalg.learning.config.Adam': 'adam',
}

# Fix loss function type IDs
loss_map = {
    'org.nd4j.linalg.lossfunctions.impl.LossNegativeLogLikelihood': 'MCXENT',
}

# Fix preprocessor type IDs
preprocessor_map = {
    'org.deeplearning4j.nn.conf.preprocessor.CnnToFeedForwardPreProcessor': 'CnnToFeedForwardPreProcessor',
}

def fix_layer_config(layer_config):
    """Fix a single layer configuration."""
    if '@class' in layer_config:
        if layer_config['@class'] in layer_type_map:
            layer_config['@class'] = layer_type_map[layer_config['@class']]
    
    # Fix activation function
    if 'activationFn' in layer_config and isinstance(layer_config['activationFn'], dict):
        if '@class' in layer_config['activationFn']:
            old_class = layer_config['activationFn']['@class']
            if old_class in activation_map:
                layer_config['activationFn']['@class'] = activation_map[old_class]
    
    # Fix weight initializer
    if 'weightInitFn' in layer_config and isinstance(layer_config['weightInitFn'], dict):
        if '@class' in layer_config['weightInitFn']:
            if layer_config['weightInitFn']['@class'] in weight_init_map:
                layer_config['weightInitFn']['@class'] = weight_init_map[layer_config['weightInitFn']['@class']]
    
    # Fix updater
    if 'iupdater' in layer_config and isinstance(layer_config['iupdater'], dict):
        if '@class' in layer_config['iupdater']:
            if layer_config['iupdater']['@class'] in updater_map:
                layer_config['iupdater']['@class'] = updater_map[layer_config['iupdater']['@class']]
    
    # Fix loss function
    if 'lossFn' in layer_config and isinstance(layer_config['lossFn'], dict):
        if '@class' in layer_config['lossFn']:
            if layer_config['lossFn']['@class'] in loss_map:
                layer_config['lossFn']['@class'] = loss_map[layer_config['lossFn']['@class']]

# Process all layer configs
if 'confs' in config:
    for conf in config['confs']:
        if 'layer' in conf:
            fix_layer_config(conf['layer'])

# Fix input preprocessors
if 'inputPreProcessors' in config:
    for key, preprocessor in config['inputPreProcessors'].items():
        if isinstance(preprocessor, dict) and '@class' in preprocessor:
            if preprocessor['@class'] in preprocessor_map:
                preprocessor['@class'] = preprocessor_map[preprocessor['@class']]

# Write back
with open(config_path, 'w') as f:
    json.dump(config, f, indent=2)

print("✓ Fixed configuration.json layer types")
