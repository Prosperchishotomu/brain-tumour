# NeuroSight AI: Project Documentation

## 1. About the Project
NeuroSight AI is a comprehensive, deep-learning-powered medical diagnostic assistance system designed specifically for neurological imaging. The project consists of a cutting-edge Java-based Model Server utilizing DeepLearning4J (DL4J) for fast, concurrent inferencing, a Django API backend for metadata persistence, and a highly responsive Next.js/React frontend crafted with clinical, glassmorphic design principles. The platform is aimed at streamlining the workflow for radiologists and neurologists via robust AI-assisted analysis.

## 2. What it Does
NeuroSight AI seamlessly processes Magnetic Resonance Imaging (MRI) brain scans and passes them through a sophisticated Convolutional Neural Network (CNN). In near real-time (sub-second inference), the engine returns:
- **Classification Output**: Automatically identifying between four unique tumor classifications.
- **Confidence Scoring**: Providing percentage-based certainty scores for the top diagnosis.
- **Probability Distribution**: Analyzing and displaying full probability sets across all 4 categories.
- **Risk Assessment**: Categorizing the threat (e.g., High Risk, Low Risk, Negative).
- **Patient Management**: Storing logs, metadata, and the scan result in an encrypted SQLite configuration for medical record-keeping and review later via dashboards.

## 3. Variables
The system operates using several continuous and categorical variables throughout its pipeline:

### Input Variables (Independent)
- **Image Data Arrays**: High-resolution MRI scan pixels (JPG, JPEG, PNG, WEBP), rescaled, normalized, and transformed into multi-dimensional arrays for CNN input.
- **Clinical Metadata**: Optional string/date variables including `Patient ID`, `Study Date`, and `Clinical Observations` (Notes).

### Output Variables (Dependent)

- **Primary Classification Label**: Categorical variable (Values: `Glioma`, `Meningioma`, `Pituitary`, or `No_Tumor`).
- **Confidence Metric**: Continuous float (0.0 to 1.0) representing bounding confidence.
- **Probability Array**: Array of four float values detailing the CNN's computed chance per class label.
- **Severity Flag**: Categorical risk categorization (Values: `High`, `Moderate`, `Low`, `None`).

## 4. Aim
The primary aim of NeuroSight AI is to significantly reduce the time-to-diagnosis in neurological wards by providing an automated, highly-accurate artificial intelligence "second-opinion" that can preemptively triage, classify, and flag MRI scans.

## 5. Objectives
1. **Reduce Processing Time**: Deliver classification results in under 3 seconds per scan locally.
2. **Clinical-Grade Accuracy**: Achieve performance metrics comparable to licensed professional radiological assessments.
3. **Seamless Usability**: Offer an intuitive, professional, and accessible user interface tailored for standard medical professionals lacking extensive IT backgrounds.
4. **Data Privacy**: Ensure local processing and strict metadata storage adherence allowing for HIPAA-compliant environments (via localized execution).

## 6. Scope
**In-Scope:**
- Real-time classification of 2D MRI scans into the 4 supported categories.
- Persistence of analysis results and clinician notes.
- Statistical breakdown representations inside of the application's dashboard.
- Provision of APIs for future localized clinical integrations.

**Out-of-Scope:**
- 3D MRI Volumetric Analysis or DICOM file support (Planned for future releases, currently out of scope).
- Complete substitution of medical professionals (NeuroSight AI strictly remains a decision-support, advisory system).
- Cloud-based, centralized global data repositories (For maximum data protection, the architecture prioritizes isolated, local instances).
