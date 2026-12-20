import http from 'k6/http';
import { sleep } from 'k6';

export const options = {
    scenarios: {
        soak_test: {
            executor: 'constant-vus',
            vus: 100,             
            duration: '1h',      
        },
    },
};

export default function () {
    http.get('https://quickpizza.grafana.com');
    sleep(1);
}