 execution: local
        script: imersao.js
        output: -

     scenarios: (100.00%) 1 scenario, 100 max VUs, 1h0m30s max duration (incl. graceful stop):
              * soak_test: 100 looping VUs for 1h0m0s (gracefulStop: 30s)



  █ THRESHOLDS 

    http_req_duration
    ✓ 'p(95)<500' p(95)=147.71ms

    http_req_failed
    ✓ 'rate<0.01' rate=0.00%


  █ TOTAL RESULTS 

    checks_total.......: 312818  86.866404/s
    checks_succeeded...: 100.00% 312818 out of 312818
    checks_failed......: 0.00%   0 out of 312818

    ✓ 200 de status code

    HTTP
    http_req_duration..............: avg=149.28ms min=138ms med=142.98ms max=3.67s p(90)=146.08ms p(95)=147.71ms
      { expected_response:true }...: avg=149.28ms min=138ms med=142.98ms max=3.67s p(90)=146.08ms p(95)=147.71ms
    http_req_failed................: 0.00%  0 out of 312818
    http_reqs......................: 312818 86.866404/s

    EXECUTION
    iteration_duration.............: avg=1.15s    min=1.13s med=1.14s    max=4.67s p(90)=1.14s    p(95)=1.14s   
    iterations.....................: 312818 86.866404/s
    vus............................: 32     min=32          max=100
    vus_max........................: 100    min=100         max=100

    NETWORK
    data_received..................: 1.0 GB 290 kB/s
    data_sent......................: 17 MB  4.7 kB/s




running (1h00m01.1s), 000/100 VUs, 312818 complete and 0 interrupted iterations
soak_test ✓ [======================================] 100 VUs  1h0m0s