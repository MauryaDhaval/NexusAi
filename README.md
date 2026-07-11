# 🤖 Nexus AI Developer Console

A high-performance, responsive developer portal and telemetry dashboard for managing, testing, and monitoring API inference gateways. 

Designed with a clean, bespoke developer interface (featuring dark mode sidebar panels, monospace telemetry metrics, and a dynamic space matrix) rather than standard template grids.

---

## 🚀 Live Deployments

*   **Production API Backend**: [https://nexusai-backend-1epd.onrender.com](https://nexusai-backend-1epd.onrender.com)
*   **Production Frontend Console**: *Currently deploying to static hosting*

---

## 🛠️ Features

### 1. Unified Telemetry Dashboard
*   **Monospace Diagnostic Metrics**: Tracks total requests, average request latency (time-to-first-token), failed request metrics, and success rates.
*   **Bespoke Data Visualizers**: Features horizontal progress bars and minimal status dots for a high-end engineering feel.
*   **Key-Level Telemetry Filters**: Switch between aggregate statistics and individual API key logs dynamically.

### 2. Secure Key Provisioning
*   **Nickname & Model Scopes**: Restrict and name credentials mapped to specific LLM models:
    *   **NVIDIA Nemotron-3 Nano (30B)** (`NVIDIA_NANO`) - Ideal for general queries and speed.
    *   **NVIDIA Nemotron-3 Omni Reasoning** (`NVIDIA_OMNI_REASONING`) - Advanced logic and multi-step reasoning tasks.
    *   **Cohere North Mini Code** (`COHERE_MINI_CODE`) - Optimized for programming and script writing.
*   **Custom Confirmation Modals**: Features a custom UI dialog gate before revoking API keys, replacing basic browser alert popups.
*   **Soft-Delete Persistence**: Connects to the backend's state override database to immediately deactivate keys.

### 3. Sandbox Chat Playground
*   **Gatekeeper Lock**: Paste your active API key to test. It connects to backend validation endpoints to unlock the chat console.
*   **Interactive Terminal**: Clean developer-centric chat emulator that renders markdown responses dynamically using the `marked` compiler.

### 4. Dynamic API Reference Documentation
*   **URL Snippet Injection**: Dynamically changes code block URLs (`cURL`, `Axios`, `Fetch`, `Python`) depending on whether you are running locally or in production.
*   **Active Key Injection**: Select an active API key from the dropdown to automatically inject it into the copyable code blocks.

### 5. Full Mobile Responsiveness
*   **Collapsible Hamburger Drawer**: Sidebar menu translates into a smooth overlay drawer on smaller screens with blurred backdrops.
*   **Adaptive Layouts**: Viewports stack vertically and padding scales down on mobile to prevent horizontal scrolling or clipping.

---

## 💻 Tech Stack
*   **Core**: React 18, Vite
*   **Styling**: Tailwind CSS
*   **Routing**: React Router DOM (supports route guards like `ProtectedRoute` and `PublicRoute`)
*   **Icons**: Lucide React
*   **API Client**: Axios (configured with request/response interceptors to attach tokens and auto-logout on 401 Unauthorized states)

---

## ⚙️ Local Setup

1.  **Clone the Repository** and navigate to the frontend folder:
    ```bash
    cd nexusai-frontend
    ```

2.  **Install Dependencies**:
    ```bash
    npm install
    ```

3.  **Configure Environment Variables**:
    Create a `.env` file in the root of the `nexusai-frontend` directory:
    ```env
    VITE_API_BASE_URL=http://localhost:8081
    ```
    *(For production builds, replace this with your hosted Render URL).*

4.  **Run Development Server**:
    ```bash
    npm run dev
    ```
    Access the portal locally at `http://localhost:5173`.

5.  **Build Production Package**:
    ```bash
    npm run build
    ```
    This bundles compiled files into the `dist/` directory.
