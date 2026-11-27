# Chrome Chatbot Extension

A Chrome extension that integrates a chatbot directly into your browser using the **Gemini API**.  
This extension allows you to have quick conversations with an AI assistant from the Chrome toolbar.  
 
# Features
- Chatbot popup directly accessible from Chrome toolbar.
- Easy-to-use interface for quick conversations.
- Customizable backend (can connect with APIs like Gemini, OpenAI, etc.).
- Lightweight and privacy-friendly.

# Configure the Gemini API

The extension uses the Gemini Interactions API with the Gemini 3.8 Flash model. The popup does not include an API-key editor; the background service reads the key from Chrome local storage for the current profile.

Revoke any API key that has been pasted into chat or embedded in extension source, and generate a replacement. A key stored on a user's device is still accessible to that user and can be extracted from the extension environment; for a distributed extension, use a backend proxy rather than asking users to embed a personal key.
