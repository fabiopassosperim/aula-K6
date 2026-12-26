
execution: local
        script: carga.js
        output: -

     scenarios: (100.00%) 1 scenario, 100 max VUs, 1m0s max duration (incl. graceful stop):
              * default: Up to 100 looping VUs for 30s over 4 stages (gracefulRampDown: 30s, gracefulStop: 30s)



  █ THRESHOLDS 

    http_req_duration
    ✓ 'p(95)<500' p(95)=147.09ms

    http_req_failed
    ✓ 'rate<0.01' rate=0.00%


  █ TOTAL RESULTS 

    checks_total.......: 2550    82.461316/s
    checks_succeeded...: 100.00% 2550 out of 2550
    checks_failed......: 0.00%   0 out of 2550

    ✓ status 200 verificado
    ✓ a página possui conteúdo

    HTTP
    http_req_duration..............: avg=143.5ms min=138.92ms med=143.19ms max=202.64ms p(90)=146.13ms p(95)=147.09ms
      { expected_response:true }...: avg=143.5ms min=138.92ms med=143.19ms max=202.64ms p(90)=146.13ms p(95)=147.09ms
    http_req_failed................: 0.00%  0 out of 1275
    http_reqs......................: 1275   41.230658/s

    EXECUTION
    iteration_duration.............: avg=1.16s   min=1.13s    med=1.14s    max=1.58s    p(90)=1.15s    p(95)=1.43s   
    iterations.....................: 1275   41.230658/s
    vus............................: 1      min=1         max=98 
    vus_max........................: 100    min=100       max=100

    NETWORK
    data_received..................: 4.8 MB 154 kB/s
    data_sent......................: 242 kB 7.8 kB/s




running (0m30.9s), 000/100 VUs, 1275 complete and 0 interrupted iterations
default ✓ [======================================] 000/100 VUs  30s