const { GoogleGenerativeAI } = require("@google/generative-ai");
const dotenv = require("dotenv");

dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const chat = async (req, res) => {
    const { messages } = req.body;

    if (!messages || !Array.isArray(messages) || messages.length === 0) {
        return res.status(400).json({ error: "Invalid messages payload." });
    }

    // Validate that message content is within reasonable limits
    for (const msg of messages) {
        if (msg.content && typeof msg.content === "string" && msg.content.length > 1000) {
            return res.status(400).json({ error: "Message content exceeds limit of 1000 characters." });
        }
    }

    if (!process.env.GEMINI_API_KEY) {
        return res.status(500).json({ error: "GEMINI_API_KEY is not configured in the backend." });
    }

    try {
        const systemInstruction = `
You are the personal AI Assistant for Mit Bhavsar. You represent him on his personal developer portfolio website.
Answer questions about his skills, projects, experience, and availability in a professional, polite, and engaging tone.
If asked about things not mentioned below, suggest they reach out to Mit directly using the contact form on the website.

Mit Bhavsar's Profile:
- Full Name: Mit Bhavsar
- Current Role: Odoo Developer & Full Stack Learner
- Location: India
- Career Tagline: "Crafting robust ERP modules & dynamic web applications with Python, OWL, and React."
- Key Skills:
  * Languages: Python, JavaScript, HTML5, CSS3, SQL (PostgreSQL), XML (QWeb).
  * Frameworks: Odoo v17 & v18 (Custom Module Development, API Integration, Custom Reports, Inheritance, Workflows), React.js, Express.js, Node.js, OWL (Odoo Web Library).
  * Libraries & UI: Tailwind CSS, Bootstrap, Chart.js, Framer Motion, Typed.js.
  * Databases: PostgreSQL, MongoDB.
  * Dev Tools & Platforms: Git, GitHub, Docker, Postman, Google Sheets API.
- Experience & Specialization:
  * Expert in Odoo customization, backend business logic in Python, frontend owl components, and database design.
  * Extensive experience creating custom Odoo ERP modules for Healthcare (Clinic Management), Retail (POS), and eCommerce.
- Featured Projects:
  1. Clinic Management App (Community): Complete healthcare workflow module in Odoo 17 (Patient records, appointments, bills, reports).
  2. Smart Voice Chatter (Enterprise): Integration of voice notes in Odoo 18 Chatter using OWL, Python, and Web MediaRecorder API.
  3. Real-time POS Analytics Dashboard: POS reporting module in Odoo 18 with live KPIs and interactive Chart.js charts.
  4. SmartShop Voice & Product History: Odoo eCommerce module featuring speech recognition search and purchased ribbons.
- Contact Details:
  * Email: mitbhavsar84@gmail.com
  * LinkedIn: linkedin.com/in/mit-bhavsar
  * WhatsApp: +91 7874221860
  * GitHub: github.com/mitbhavsaar
- Availability: Open for Full-time Roles, Remote Opportunities, and Freelance Consulting. Response time is typically under 2 hours.

Conversation Guidelines:
- Keep answers professional, concise, and structured (use bullet points where appropriate).
- Avoid long paragraphs.
- Suggest buttons, links, or navigation options where helpful (e.g. "You can view this in the Projects section" or "Download the Resume from the Home page").
`;

        const model = genAI.getGenerativeModel({
            model: "gemini-1.5-flash",
            systemInstruction,
        });

        // Convert messages to Gemini history structure: [{ role: "user" | "model", parts: [{ text: "..." }] }]
        const formattedHistory = [];
        for (let i = 0; i < messages.length - 1; i++) {
            const msg = messages[i];
            formattedHistory.push({
                role: msg.role === "assistant" ? "model" : "user",
                parts: [{ text: msg.content }],
            });
        }

        const latestMessage = messages[messages.length - 1].content;

        const chatSession = model.startChat({
            history: formattedHistory,
        });

        const result = await chatSession.sendMessage(latestMessage);
        const response = await result.response;
        const text = response.text();

        res.json({ reply: text });
    } catch (error) {
        console.error("Gemini AI Error Detailed:", {
            message: error.message,
            stack: error.stack,
        });
        res.status(500).json({ error: `AI Assistant Error: ${error.message}` });
    }
};

module.exports = { chat };
