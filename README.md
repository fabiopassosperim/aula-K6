Enquanto estudava testes no K6, descobri o site do Quick Pizza, site esse onde sabores de pizza são exibidos para a aprovação ou não do usuário. Realizei dois testes utilizando o K6 nesse site: Um teste de carga e outro de imersão.

O teste de carga teve duração de 30 segundos, com até 100 usuários virtuais simulando acessos ao site ao mesmo tempo, começando lentamente com 25 deles e passando por ramp-ups conforme o tempo passava. Havia duas checagens: se as respostas do HTTP mostrariam status 200 sempre e se o conteúdo do site seria exibido para os usuários.

Além disso, adicionei dois critérios de desempenho: o percentil 95 deveria permanecer abaixo dos 500 milissegundos e a taxa de falha nas requisições deveria ficar abaixo de 1%. Respectivamente, o tempo no percentil ficou um pouco acima de 147 milissegundos e a taxa de falha foi de 0%, portanto os dois foram atendidos.

O teste de imersão também teve 100 usuários e os mesmos critérios do teste de carga, porém com duração de uma hora e com os 100 VUs ao mesmo tempo simulando acessos. Os critérios também passaram. Porém as médias nos tempos de resposta ficaram muito próximas, mesmo com essa diferença gritante entre os 30 segundos de um teste e uma hora do outro, demonstrando que o Quick Pizza é bem estável mesmo em cenários tão diferentes.





