import axios from 'axios';

const REPLICATE_API_URL = 'https://api.replicate.com/v1/predictions';
const REPLICATE_API_TOKEN = 'your_api_token_here'; // Replace with your actual API token

export interface RecraftCrispUpscaleResponse {
    id: string;
    output: string[];
    status: string;
}

export async function callRecraftCrispUpscale(inputImage: string): Promise<RecraftCrispUpscaleResponse> {
    const response = await axios.post(REPLICATE_API_URL, {
        version: 'recraft-ai/recraft-crisp-upscale',
        input: {
            image: inputImage,
        },
    }, {
        headers: {
            'Authorization': `Token ${REPLICATE_API_TOKEN}`,
            'Content-Type': 'application/json',
        },
    });

    return response.data;
}