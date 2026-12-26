import http from 'k6/http';
import { sleep, check } from 'k6';

export const options = {
    stages: [
        { duration: '5s', target: 25 },
        { duration: '10s', target: 50 },
        { duration: '10s', target: 100 },
        { duration: '5s', target: 0 },
    ],

    thresholds: {
        http_req_duration: ['p(95)<500'],
        http_req_failed: ['rate<0.01'],
    },
};

export default function () {
    const response = http.get('https://quickpizza.grafana.com');

    check(response, {
        'status 200 verificado': (r) => r.status === 200,
        'a página possui conteúdo': (r) =>
            r.body && r.body.length > 0,
    });

    sleep(1);
}