interface GenerateAIParams {
  toolId: string;
  prompt: string;
  options?: any;
}

export async function generateAI({ toolId, prompt, options }: GenerateAIParams, retries = 1): Promise<{ result: string }> {
  try {
    const res = await fetch('/api/generate-ai', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ toolId, prompt, options }),
    });

    const data = await res.json();

    if (!res.ok) {
      // Don't retry if it's a hard quota limit (429 with our specific quota message) or an auth/model error (401/404)
      const isRetryable = res.status === 503 || (res.status === 500 && !data.error?.includes('unavailable'));
      
      if (isRetryable && retries > 0) {
        await new Promise(r => setTimeout(r, 1500)); // Short backoff
        return generateAI({ toolId, prompt, options }, retries - 1);
      }
      
      throw new Error(data.error || 'Failed to generate output.');
    }

    return data;
  } catch (err: any) {
    if (retries > 0 && err.message === 'Failed to fetch') {
      await new Promise(r => setTimeout(r, 1500));
      return generateAI({ toolId, prompt, options }, retries - 1);
    }
    throw new Error(err.message || 'Unable to reach the AI service. Please check your connection and try again.');
  }
}
