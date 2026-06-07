
# Legal Mock Trial Simulator - User Guide

Welcome to the Legal Mock Trial Simulator! This guide will help you understand how to use the application effectively.

## 1. Accessing the Application

*   You will need an **Access Key** to use the application. This key should be provided to you by the administrator.
*   Enter your Access Key on the login screen to unlock the application.

## 2. Getting Started: Disclaimer

*   Upon your first login, or if the terms have been updated, you will see a **Usage Acknowledgment** pop-up.
*   Please read this disclaimer carefully. It outlines the capabilities and limitations of the AI-generated content.
*   You must click "Agree & Proceed" to continue using the application.

## 3. Main Interface Overview

The application is divided into three main sections:

### Section 1: Upload Case Documents

*   **Purpose:** To provide the AI with the text from your legal case files.
*   **How to Use:**
    *   Click the "Select PDF files" area or drag and drop your PDF documents onto it.
    *   You can upload multiple PDF files. The text from all uploaded documents will be combined and sent to the AI for analysis.
    *   Only PDF files (`.pdf`) are accepted.
    *   Uploaded files will be listed below the upload area. You can remove a file by clicking the "Remove" button next to its name.
*   **Tooltip:** Hover over the information icon (ⓘ) in this section for a quick tip.

### Section 2: Configure Analysis Settings

*   **Purpose:** To customize how the AI analyzes your documents and generates arguments.
*   **Settings:**
    *   **Your Role:** Select whether you are representing the "Plaintiff" or "Defendant." This helps the AI frame arguments from your perspective.
    *   **Argument Depth:**
        *   `Basic`: High-level summary of arguments.
        *   `Intermediate`: Detailed arguments with supporting points.
        *   `Advanced`: In-depth analysis and complex reasoning.
    *   **Argumentative Tone:** Choose the style for the AI's arguments (e.g., `Aggressive`, `Conservative`, `Balanced`).
    *   **Focus Areas (Optional):** Check specific legal areas (e.g., "Breach of Contract," "Negligence") if you want the AI to prioritize these in its analysis.
    *   **Request Citations:** If checked, the AI will attempt to reference specific parts of your uploaded documents (e.g., "As stated in Document X, section Y..."). The quality of citations depends on the clarity and structure of the source text.
*   **Tooltips:** Hover over the information icon (ⓘ) next to each setting for a brief explanation.

### Section 3: Generate and View Arguments

*   **Generate Arguments Button:** Once you have uploaded documents and configured settings, click this button.
    *   The button will be disabled if no files are uploaded, if the AI is already generating, or if your daily simulation limit is reached.
    *   While generating, a loading spinner will appear.
*   **Start New Case / Reset Button:** Clears all uploaded files, resets settings to default, and clears any previously generated arguments. This does not reset your daily simulation count.
*   **Simulation Usage:** Below the action buttons, you'll see how many simulations you have left for the day.
    *   If you are nearing your limit, a link may appear to request more simulations.
    *   If you have reached your limit, you will be prompted to request an increase.
*   **Error Display:** If any errors occur during PDF processing or argument generation, they will be displayed in a red box.
*   **API Key Notice:** If the application's connection to the AI service isn't configured correctly by the administrator, a yellow notice about the API Key will appear.
*   **Generated Arguments & Analysis:**
    *   Once the AI completes its analysis, the results will appear in this section.
    *   The output is structured by "Counts" or claims identified by the AI.
    *   For each count, you will typically see:
        *   Your selected role's initial argument.
        *   The opposing party's potential counter-argument.
        *   Your selected role's potential rebuttal.
    *   The text is formatted for readability.

## 4. Support and Help

*   **Help & Support Button (Header):** Located in the top-right header. Clicking this opens a pop-up form.
    *   Enter your email and describe your issue or question.
    *   Clicking "Send Request" will open your default email client with a pre-filled email to `support@rapidtechconsultants.com`.
*   **User Guide Link (Header):** A link to this document for easy reference.

## 5. Daily Simulation Limits

*   To ensure fair usage and manage costs, there's a daily limit on the number of times you can generate arguments.
*   Your remaining simulations are displayed near the "Generate Arguments" button.
*   If you need more simulations, use the "Request more?" or "Request increase?" link that appears when you are near or at your limit. This will open the support modal to send an email request.

## 6. Best Practices

*   **Clear PDFs:** Use clear, text-based PDFs for best results. Scanned PDFs (images of text) might not process as accurately.
*   **Experiment:** Try different settings (depth, tone, focus areas) to see how they affect the AI's output.
*   **Verify Information:** Always critically review the AI-generated content. It's a tool to assist, not replace, your legal expertise and research.
*   **Be Specific with Focus Areas:** If you have particular claims in mind, selecting them in "Focus Areas" can yield more targeted results.

Thank you for using the Legal Mock Trial Simulator!
