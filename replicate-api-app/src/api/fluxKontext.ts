import axios from 'axios';

const FLUX_KONTEXT_API_URL = 'https://api.replicate.com/v1/predictions';

export const callFluxKontext = async (inputData: any) => {
    try {
        const response = await axios.post(FLUX_KONTEXT_API_URL, {
            version: 'black-forest-labs/flux-kontext-max',
            input: inputData
        }, {
            headers: {
                'Authorization': `Token YOUR_REPLICATE_API_TOKEN`,
                'Content-Type': 'application/json'
            }
        });

        return response.data;
    } catch (error) {
        console.error('Error calling Flux Kontext API:', error);
        throw error;
    }
};