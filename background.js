const API_URL = "https://generativelanguage.googleapis.com/v1beta";
const TARGET_MODEL = "gemini-3.8-flash";

async function handleGeminiRequest(query) {
    try {
        const { geminiApiKey } = await chrome.storage.local.get("geminiApiKey");
        if (!geminiApiKey) {
            throw new Error('Save a Gemini API key in the extension popup before sending a request.');
        }

        const response = await fetch(`${API_URL}/interactions`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "x-goog-api-key": geminiApiKey
            },
            body: JSON.stringify({
                model: TARGET_MODEL,
                input: query,
                generation_config: {
                    max_output_tokens: 2048,
                }
            })
        });

        const data = await response.json();
        if (!response.ok) {
            throw new Error(data.error && data.error.message || 'Failed to get response from Gemini');
        }

        const answer = Array.isArray(data.steps)
            ? data.steps
                .filter(step => step.type === "model_output")
                .flatMap(step => Array.isArray(step.content) ? step.content : [])
                .filter(content => content.type === "text" && typeof content.text === "string")
                .map(content => content.text)
                .join("")
            : null;
        if (!answer) {
            throw new Error('Invalid response format from AI');
        }

        return { answer: formatResponse(answer) };
    } catch (error) {
        console.error('Gemini API Error:', error);
        throw new Error(error.message || 'Failed to process request');
    }
}

function formatResponse(text) {
    
    return text
        .replace(/^\s+|\s+$/g, '') 
        .replace(/\n{3,}/g, '\n\n'); 
}

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.type === "ask_gemini") {
        handleGeminiRequest(message.query)
            .then(sendResponse)
            .catch(error => sendResponse({ error: error.message }));
        return true; 
    }
});