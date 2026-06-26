    import Chatbot from "https://cdn.jsdelivr.net/npm/flowise-embed/dist/web.js"
    Chatbot.init({
        chatflowid: "de460f60-9d80-436d-81fe-a6b8416beb80",
        apiHost: "https://cloud.flowiseai.com",
  
    chatflowConfig: {},
 
    theme: {
        button: {
            backgroundColor: "#1976d2",
            right: 20,
            bottom: 20,
            size: 50
        },
 
        chatWindow: {
            welcomeMessage:
                "Hello 👋 I am your Research yAssistant. How can I help you today?",
 
            backgroundColor: "#ffffff",
 
            botMessage: {
                backgroundColor: "#f7f8ff"
            },
 
            userMessage: {
                backgroundColor: "#1976d2"
            }
        }
    }
});