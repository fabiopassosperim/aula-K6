RESULTADO DO TESTE DE IMERSÃO:
scenarios: (100.00%) 1 scenario, 100 max VUs, 1h0m30s max duration (incl. graceful stop):
              * soak_test: 100 looping VUs for 1h0m0s (gracefulStop: 30s)

  █ TOTAL RESULTS 

    HTTP
    http_req_duration..............: avg=154.64ms min=140.41ms med=145.87ms max=9.23s  p(90)=149.77ms p(95)=151.46ms
      { expected_response:true }...: avg=154.64ms min=140.41ms med=145.87ms max=9.23s  p(90)=149.77ms p(95)=151.46ms
    http_req_failed................: 0.00%  0 out of 311406
    http_reqs......................: 311406 86.474062/s

    EXECUTION
    iteration_duration.............: avg=1.15s    min=1.14s    med=1.14s    max=10.23s p(90)=1.15s    p(95)=1.15s   
    iterations.....................: 311406 86.474062/s
    vus............................: 25     min=25          max=100
    vus_max........................: 100    min=100         max=100

    NETWORK
    data_received..................: 1.0 GB 289 kB/s
    data_sent......................: 17 MB  4.7 kB/s




running (1h00m01.1s), 000/100 VUs, 311406 complete and 0 interrupted iterations
soak_test ✓ [======================================] 100 VUs  1h0m0s