# NeuroSight AI: Brain Tumor Detection System

NeuroSight AI is a professional, full-stack medical imaging application designed for rapid, AI-powered brain tumor detection. The system features a premium, glassmorphic dashboard and a robust neural engine using a CNN architecture for MRI analysis.

## 🎨 Premium Design System

The system has been meticulously designed with a "medical-tech" aesthetic:
- **Glassmorphic UI**: High-end transparency and backdrop blur effects on all interface elements.
- **Vibrant Medical Palette**: A sophisticated Indigo-and-Slate color scheme for a clinical feel.
- **Dynamic Feedback**: Real-time progress monitoring and high-fidelity confidence scoring.
- **Responsive Diagnostics**: Fully optimized for Desktop, Tablet, and Mobile devices.

## 🚀 Quick Start (Local Run)

NeuroSight AI is optimized for direct local execution on Windows. Docker is NOT required.

### 1. Initial Setup
Run the setup script once to configure your environment, install dependencies, and build the neural engine:
```powershell
.\setup-local.ps1
```

### 2. Start Services
Launch all three diagnostic modules (Java Model Server, Django API, and Next.js Frontend) in synchronized terminal windows:
```powershell
.\run-local.ps1
```

Access the dashboard at **[http://localhost:3000](http://localhost:3000)**

---

## 🏗️ System Architecture

1. **Neuro-Engine (Java Model Server)**:
   - High-performance REST API for ML inference.
   - Built with **DeepLearning4J (DL4J)** for native multi-threaded execution.
   - Default Port: `8080`

2. **Diagnostic Registry (Django API)**:
   - Metadata persistence and case history management.
   - SQLite-backed storage for effortless local hosting.
   - Default Port: `8000`

3. **Clinician Dashboard (Next.js)**:
   - React-based diagnostic interface.
   - Real-time MRI processing and visualization.
   - Default Port: `3000`

## 🛠️ Requirements

- **Java**: 11 or higher
- **Maven**: For building the Model Server
- **Python**: 3.8 to 3.11
- **Node.js**: 18.x or higher

## ⚠️ Medical Disclaimer

**IMPORTANT**: NeuroSight AI is an experimental diagnostic assistance tool. Results are provided for informational and research purposes only. All AI-generated interpretations MUST be verified by a board-certified neurologist or radiologist.

## 📄 License

This project is provided for educational and clinical research purposes.
