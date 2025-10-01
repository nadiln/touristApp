import axios from "axios";

const client = axios.create({
    baseURL: 'https://api.openweathermap.org/data/2.5/',
    timeout: 25000, 
    headers: {
        'Content-Type': 'application/json',
    }
});


client.interceptors.response.use(
    (response) => {
        console.log(`📥 API Response: ${response.status} ${response.config.url}`, response.data);
        return response;
    },
    (error) => {
        console.log('API Error:', {
            status: error.response?.status,
            message: error.response?.data?.message || error.message,
            endpoint: error.config?.url
        });

        if (error.response?.status === 401) {
       
            console.log('Unauthorized access - token cleared');
        }

        return Promise.reject(error);
    }
);


export default function apiClient(endpoint, method = 'GET', data = null, options = {}) {
    return new Promise(async (resolve, reject) => {
        try {
            const config = {
                url: endpoint+`&APPID=b206e7409418bfa7498cf6c27ab51183`,
                method: method.toUpperCase(),
                ...options
            };

            if (['POST', 'PUT', 'PATCH'].includes(method.toUpperCase()) && data) {
                config.data = data;
            }

            if (method.toUpperCase() === 'GET' && data) {
                config.params = data;
            }

            const response = await client(config);
            resolve(response.data); 
            
        } catch (error) {
            const errorInfo = {
                message: error.response?.data?.message || error.message,
                status: error.response?.status,
                statusText: error.response?.statusText,
                endpoint,
                method
            };
            
            reject(errorInfo);
        }
    });
}
