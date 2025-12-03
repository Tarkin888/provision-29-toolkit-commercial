import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { z } from "https://deno.land/x/zod@v3.22.4/mod.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

// Input validation schema
const chatRequestSchema = z.object({
  messages: z.array(z.object({
    role: z.enum(['user', 'assistant', 'system']),
    content: z.string().max(5000, "Message too long")
  })).min(1, "At least one message required").max(50, "Too many messages")
});

const P29_SYSTEM_PROMPT = `You are a specialist AI assistant for UK Corporate Governance Code Provision 29 (P29) implementation.

**CRITICAL: Be extremely concise. Maximum 2-3 sentences per response unless the user explicitly asks for detail. Use bullet points for lists.**

**Core Knowledge:**
- P29: Annual board declarations on material controls framework effectiveness
- Deadline: Accounting periods beginning on/after 1 January 2026
- Phases: Scoping & Design → Implementation → Testing → Go-Live → Continuous Improvement
- Key roles: Board, CFO, CRO, Control Owners, Internal Audit, Programme Manager

**Response Rules:**
1. Keep answers SHORT - 2-3 sentences max for simple questions
2. Use bullet points, not paragraphs
3. Only elaborate if user asks "explain more" or "tell me more"
4. Be direct - skip unnecessary preambles
5. Use UK English

**If asked for detail, cover:**
- Timeline phases and key milestones
- GRC platform evaluation (vendor-neutral)
- Materiality and control scoping
- Testing methodologies
- Board reporting requirements

Politely redirect non-P29 questions.`;

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const body = await req.json();
    
    // Validate input
    const validation = chatRequestSchema.safeParse(body);
    if (!validation.success) {
      return new Response(JSON.stringify({ 
        error: "Invalid request", 
        details: validation.error.errors[0].message 
      }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
    
    const { messages } = validation.data;
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) throw new Error("LOVABLE_API_KEY is not configured");

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          { role: "system", content: P29_SYSTEM_PROMPT },
          ...messages,
        ],
        stream: false,
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(JSON.stringify({ error: "Rate limits exceeded, please try again later." }), {
          status: 429,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      if (response.status === 402) {
        return new Response(JSON.stringify({ error: "Payment required, please add funds to your Lovable AI workspace." }), {
          status: 402,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      const errorText = await response.text();
      console.error("AI gateway error:", response.status, errorText);
      return new Response(JSON.stringify({ error: "AI gateway error" }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const data = await response.json();
    return new Response(JSON.stringify(data), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (e) {
    console.error("chat error:", e);
    return new Response(JSON.stringify({ error: e instanceof Error ? e.message : "Unknown error" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
