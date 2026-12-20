import http from 'k6/http';
import { sleep } from 'k6';

export const options = {
    stages: [
        { duration: '5s', target: 25 },
        { duration: '10s', target: 50 },
        { duration: '10s', target: 100 },
        { duration: '5s', target: 0 },
    ],
};

export default function () {
    http.get('https://quickpizza.grafana.com');
    sleep(1);
}