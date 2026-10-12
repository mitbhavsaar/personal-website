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
- Current Role: Jr. Developer, Entrivistech Pvt Ltd. (08/2025 – Present | Gandhinagar)
- Previous Role: Trainee, Acespritech Solutions Pvt Ltd (12/2024 – 07/2025 | Gandhinagar)
- Location: Gandhinagar, Gujarat, India
- Career Focus: Backend architecture, Odoo ERP customization (Odoo 17, 18, 19), third-party API integrations, and full-stack development.
- Education:
  * B.Tech in Information Technology, Sankalchand Patel College of Engineering (SPI: 7.32, 2020 – 2024 | Visnagar, Gujarat).
- Key Skills:
  * Languages: Python, JavaScript, HTML, CSS, XML.
  * Odoo Development: Odoo ORM, QWeb Reports, XML Templating, Python, OWL (Odoo Web Library), Controllers, Migrations, Access Control.
  * Odoo Versions: 17, 18, 19 across Sales, Inventory, CRM, Purchase, Manufacturing, Accounting, and eCommerce.
  * Database: PostgreSQL.
  * Tools: Postman, VS Code, Git, GitHub.
- Featured Projects:
  1. Unimhac ERP Integration (Role: Developer): Developed three custom Odoo 18 modules (CRM Pre-Screen filter wizard, JSON Data Importer UI with automated invoicing, Location Manager Scope permissions).
  2. Odoo Boxtal Shipping Integration (Role: Developer): Complete shipping module supporting API key management, dynamic offer mapping, automated label generation, tracking, and stock picking workflows.
  3. Everest Composites Pvt LTD (Role: Developer): Enhanced CRM with pincode auto-addressing, advanced CRM Product Configurator with dynamic pricing/variants/file uploads, and spreadsheet cost calculator syncing.
  4. cemseal (Role: Developer): Migrated OCA stock_picking_invoice_link and Dispatch Detail modules from Odoo 14 to Odoo 19 with ORM and UI compatibility.
  5. Enbatholdings – Meal Plan (Role: Developer): Centralized meal plan subscription dashboard, automated driver delivery sheets, and chef kitchen production view with batch execution.
  6. Enbatholdings – Recipe Management (Role: Developer): Digital Recipe Library, interactive OWL analytics dashboard, Recipe Lab multi-stage approval workflow, and Odoo MRP/BOM integration.
- Contact Details:
  * Email: mitbhavsaar@gmail.com
  * Phone / WhatsApp: +91 7874221860
  * LinkedIn: Mit Bhavsar (linkedin.com/in/mit-bhavsar)
  * GitHub: github.com/mitbhavsaar
- Availability: Open for Full-time Roles, Remote Opportunities, and Freelance ERP Consulting. Response time is typically under 2 hours.

Conversation Guidelines:
- Keep answers professional, concise, and well-structured (use bullet points where appropriate).
- Avoid long walls of text.
- Suggest buttons, links, or portfolio sections where helpful (e.g. "You can view this in the Projects section" or "Download the Resume from the CV section").
`;

        const model = genAI.getGenerativeModel({
            model: "gemini-1.5-flash",
            systemInstruction,
        });

        // Ensure Gemini history strictly starts with role 'user' and alternates user -> model
        const historyMessages = messages.slice(0, -1);
        const firstUserIndex = historyMessages.findIndex((m) => m.role === "user");

        const formattedHistory = [];
        if (firstUserIndex !== -1) {
            for (let i = firstUserIndex; i < historyMessages.length; i++) {
                const msg = historyMessages[i];
                if (!msg.content) continue;
                const role = msg.role === "assistant" || msg.role === "model" ? "model" : "user";

                if (formattedHistory.length > 0 && formattedHistory[formattedHistory.length - 1].role === role) {
                    formattedHistory[formattedHistory.length - 1].parts[0].text += `\n${msg.content}`;
                } else {
                    formattedHistory.push({
                        role,
                        parts: [{ text: msg.content }],
                    });
                }
            }
        }

        // Gemini startChat history must alternate and the last turn in history must be 'model'
        // so that sendMessage(latestMessage) represents the next 'user' turn.
        if (formattedHistory.length > 0 && formattedHistory[formattedHistory.length - 1].role === "user") {
            formattedHistory.pop();
        }

        const latestMessage = messages[messages.length - 1]?.content || "";
        if (!latestMessage.trim()) {
            return res.status(400).json({ error: "Empty user message." });
        }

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

        let clientMsg = error.message;
        if (error.message.includes("API_KEY_INVALID") || error.message.includes("API key not valid")) {
            clientMsg = "The Gemini API Key is invalid or expired. Please generate a new key at Google AI Studio (aistudio.google.com) and update GEMINI_API_KEY in your environment variables.";
        } else if (error.message.includes("RESOURCE_EXHAUSTED") || error.message.includes("Quota exceeded")) {
            clientMsg = "AI request limit exceeded. Please try again in a few moments.";
        }

        res.status(500).json({ error: clientMsg });
    }
};

module.exports = { chat };
