import OpenAI from 'openai';
import { AIPromptInput, AIPromptOutput } from '@/types';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY!,
});

/**
 * Generate AI insights for a product
 */
export async function generateInsight(input: AIPromptInput): Promise<AIPromptOutput> {
  const prompt = `You are helping a store owner understand why their product isn't selling well.

Product: ${input.productName}
Price: ${input.price}
People who viewed it: ${input.views}
People who added to cart: ${input.addToCarts}
People who bought it: ${input.purchases}
${input.category ? `Category: ${input.category}` : ''}

Provide a simple, non-technical explanation of what's happening and suggest 2-3 specific actions the owner can take to improve sales.

Use plain language. Avoid jargon like "conversion rate", "funnel", "AOV". Instead use phrases like "people viewing", "people buying", "people leaving without buying".

Output your response as JSON in this exact format:
{
  "insight": "One sentence explanation in plain language",
  "actions": [
    "First specific action to try",
    "Second specific action to try",
    "Third specific action to try (optional)"
  ]
}`;

  try {
    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content: 'You are a helpful ecommerce advisor who explains things in simple, non-technical language. Always respond with valid JSON only.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      temperature: 0.7,
      max_tokens: 300,
      response_format: { type: 'json_object' },
    });

    const responseText = completion.choices[0].message.content;
    if (!responseText) {
      throw new Error('Empty response from OpenAI');
    }

    const parsed = JSON.parse(responseText);
    
    // Validate response structure
    if (!parsed.insight || !Array.isArray(parsed.actions)) {
      throw new Error('Invalid response format from OpenAI');
    }

    return {
      insight: parsed.insight,
      actions: parsed.actions.slice(0, 3), // Max 3 actions
    };
  } catch (error) {
    console.error('Error generating AI insight:', error);
    
    // Fallback response if AI fails
    return {
      insight: 'This product has fewer purchases than expected based on how many people are viewing it.',
      actions: [
        'Consider offering a limited-time discount to encourage purchases',
        'Review the product description to make sure it clearly explains the benefits',
        'Check if similar products are priced lower and adjust accordingly',
      ],
    };
  }
}

/**
 * Generate insights for multiple products in batch
 */
export async function generateInsightsBatch(inputs: AIPromptInput[]): Promise<AIPromptOutput[]> {
  // Process in batches of 5 to avoid rate limits
  const batchSize = 5;
  const results: AIPromptOutput[] = [];

  for (let i = 0; i < inputs.length; i += batchSize) {
    const batch = inputs.slice(i, i + batchSize);
    const batchPromises = batch.map(input => generateInsight(input));
    
    const batchResults = await Promise.all(batchPromises);
    results.push(...batchResults);

    // Wait 1 second between batches to respect rate limits
    if (i + batchSize < inputs.length) {
      await new Promise(resolve => setTimeout(resolve, 1000));
    }
  }

  return results;
}
