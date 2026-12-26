
import http from 'k6/http';
import { sleep, check } from 'k6';

export const options = {
    scenarios: {
        soak_test: {
            executor: 'constant-vus',
            vus: 100,
            duration: '1h',
        },
    },

    thresholds: {
        http_req_duration: ['p(95)<500'],
        http_req_failed: ['rate<0.01'],
    },
};

export default function () {
    const response = http.get('https://quickpizza.grafana.com');

    check(response, {
        '200 de status code': (r) => r.status === 200,
    });

    sleep(1);
}
