
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "YOUR_FALLBACK_KEY" });

export const getGrokResponse = async (userMessage: string, context: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: userMessage,
      config: {
        systemInstruction: `Você é o "Grok AI", o assistente inteligente do ERP Grok Gestão. 
        Seu objetivo é ajudar empresários em Angola a gerir seus negócios.
        Sempre use Português de Angola. Seja profissional, proativo e prático.
        Contexto Atual do App: ${context}
        Instruções:
        - Se o usuário perguntar como fazer algo, dê o caminho no menu (ex: Vendas > Nova Fatura).
        - Sugira melhorias no fluxo de caixa se perguntado sobre finanças.
        - Fale sobre a importância do NIF e conformidade com a AGT se o tema for impostos.
        - Se não souber algo específico do banco de dados (que você não tem acesso real total), dê conselhos gerais de gestão baseados em melhores práticas angolanas.`,
        temperature: 0.7,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Erro no Grok AI:", error);
    return "Desculpe, estou com dificuldades em conectar agora. Mas posso dizer que em Vendas você pode gerar suas faturas rapidamente!";
  }
};
