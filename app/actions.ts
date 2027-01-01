'use server';

import OpenAI from 'openai';

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

export async function fetchDetails(prevState, formData: FormData) {
  try {
    console.log('DATA: ', formData)
    const file = formData.get('file_input') as File;

    if (!file) {
      throw new Error('Image file not found!');
    }

    const buffer = Buffer.from(await file.arrayBuffer());

    const base64 = buffer.toString('base64');
    const imageUrl = `data:${file.type};base64,${base64}`;

    const response = await client.responses.create({
      model: process.env.OPENAI_MODEL,
      input: [
        {
          role: 'user',
          content: [
            {
              type: 'input_text',
              text: `
                Analyse this photograph for Photographer's Eye.

                Provide information on:

                1. Photography composition and style
                2. Cultural interpretation
              `
            },
            {
              type: 'input_image',
              image_url: imageUrl,
              detail: 'high',
            },
          ],
        },
      ],
    });

    if (response.error) {
      return {
        result: "",
        error: response.status,
      }
    }

    return {
      result: response.output_text,
      error: "",
    }
  } catch (error) {
    throw new Error(error);
  }
}