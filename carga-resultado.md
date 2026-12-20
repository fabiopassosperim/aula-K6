RESULTADO DO TESTE DE CARGA:
scenarios: (100.00%) 1 scenario, 100 max VUs, 1m0s max duration (incl. graceful stop):
              * default: Up to 100 looping VUs for 30s over 4 stages (gracefulRampDown: 30s, gracefulStop: 30s)

  █ TOTAL RESULTS 

    HTTP
    http_req_duration..............: avg=146.55ms min=139.8ms med=145.69ms max=225.17ms p(90)=149.47ms p(95)=151.47ms
      { expected_response:true }...: avg=146.55ms min=139.8ms med=145.69ms max=225.17ms p(90)=149.47ms p(95)=151.47ms
    http_req_failed................: 0.00%  0 out of 1268
    http_reqs......................: 1268   41.183948/s

    EXECUTION
    iteration_duration.............: avg=1.17s    min=1.14s   med=1.14s    max=2s       p(90)=1.15s    p(95)=1.43s   
    iterations.....................: 1268   41.183948/s
    vus............................: 14     min=4         max=99 
    vus_max........................: 100    min=100       max=100

    NETWORK
    data_received..................: 4.7 MB 154 kB/s
    data_sent......................: 242 kB 7.9 kB/s

running (0m30.8s), 000/100 VUs, 1268 complete and 0 interrupted iterations
default ✓ [======================================] 000/100 VUs  30s