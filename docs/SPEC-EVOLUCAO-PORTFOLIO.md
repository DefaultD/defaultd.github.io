# Spec de evolução do portfólio de Kauê Sobral

Data de referência 14/11/2026  
Estado Rascunho para revisão  
Site https://defaultd.github.io/  
Repositório https://github.com/DefaultD/defaultd.github.io

## 1. Objetivo e decisões confirmadas

Transformar o portfólio em uma demonstração verificável de engenharia de software. O visitante deve conseguir usar o produto, compreender as decisões de implementação e consultar as evidências de cada entrega.

Decisões do responsável nesta conversa

- Público prioritário de recrutadores e líderes técnicos.
- Primeiro assistente voltado ao currículo, à trajetória e aos projetos de Kauê, com fontes e limites claros.
- Prioridade para a opção mais econômica possível.
- Orion v2 apresentado como projeto em desenvolvimento, com código privado.
- OrbixHub e Orion v2 mantêm o destaque como principais projetos.

As escolhas técnicas e os valores de avaliação abaixo são propostas de implementação. O modelo de IA será selecionado após uma prova pequena de qualidade e consumo. A implantação do serviço de IA depende da configuração da conta do provedor.

## 2. Ponto de partida verificável

A primeira publicação no GitHub Pages ocorreu em 13/11/2026. O commit de referência é [4fbbd69](https://github.com/DefaultD/defaultd.github.io/commit/4fbbd6995809c9bfcce579e1e789e64cd972ea06).

A versão atual contém HTML, CSS e JavaScript, tradução PT/EN, alternância de tema, animações de entrada, cards de projetos, filtros, trajetória profissional e download do currículo.

Durante a construção foram feitas verificações de sintaxe, de textos e de links, inspeção do PDF e testes manuais no navegador para tradução, tema, filtros, navegação e tamanhos de tela. A publicação utilizou o deploy padrão do GitHub Pages. O repositório ainda não contém uma suíte automatizada de testes da aplicação.

O registro retrospectivo da V1 deve indicar as etapas e ferramentas efetivamente usadas. Este histórico registra a construção com Codex. O campo de ferramentas de versões futuras poderá registrar Claude ou outro assistente quando utilizado e documentado naquela entrega.

A proposta é chamar essa publicação de V1 inicial na apresentação. A criação de tags semânticas será parte do novo processo de releases.

## 3. Experiência do visitante

O percurso principal será conhecer Kauê, explorar os projetos, perguntar ao assistente e abrir Como construí para entender a implementação.

A navegação ganha Como construí, com âncora própria e conteúdo PT/EN. O assistente começa como um painel acionado por Pergunte sobre mim. A seção atual Experiência continua apresentando a trajetória profissional. A futura área de demonstrações técnicas recebe o nome proposto Laboratório, para que tenha uma finalidade distinta na navegação.

A aparência segue a identidade atual, com foto colorida, preto e vermelho, tema claro, animações de scroll e respeito a movimento reduzido.

### Como construí

A seção tem um resumo acessível a quem avalia o perfil rapidamente e detalhes expansíveis para quem deseja inspecionar a engenharia.

Cada release apresenta

- O problema que motivou a mudança e o resultado entregue.
- O papel de Kauê na especificação, revisão, desenvolvimento e entrega.
- As ferramentas e assistentes de IA utilizados.
- As decisões técnicas, alternativas consideradas e razões da escolha.
- A spec correspondente à versão.
- Os testes executados e os resultados observados.
- O commit ou PR, a execução do CI e o ambiente publicado.
- As limitações conhecidas e o próximo passo.

Os estados públicos serão Planejado, Em construção e Publicado. Apenas versões com deploy concluído recebem Publicado. A data de publicação vem da entrega real. Resultados medidos devem indicar o ambiente e a data da medição.

A interface mostra a versão mais recente primeiro e permite consultar as anteriores. O conteúdo das releases será editado em arquivo versionado, com campos PT/EN. Esse arquivo alimentará a interface para evitar divergência entre o histórico escrito e o publicado.

Exemplo de registro da V1 inicial

| Campo | Conteúdo verificável |
| --- | --- |
| Problema | Apresentar trajetória, projetos e currículo em um endereço público |
| Decisão | HTML, CSS e JavaScript com hospedagem estática no GitHub Pages |
| Ferramenta de apoio | Codex, com requisitos e revisões fornecidos por Kauê |
| Validação | Sintaxe, links, currículo, idiomas, temas, navegação e inspeção responsiva no navegador |
| Evidência | Commit 4fbbd69 e [execução do deploy](https://github.com/DefaultD/defaultd.github.io/actions/runs/43531601648) |
| Data | 13/11/2026 |

### Assistente

A apresentação identifica o sistema como assistente de IA sobre o perfil profissional de Kauê. O texto informa que a resposta usa fontes aprovadas e que os dados da conversa são enviados ao serviço de IA escolhido.

O painel oferece perguntas iniciais

- Que experiência o Kauê tem com mensageria?
- O que ele construiu no OrbixHub?
- Como ele trabalha com deploy e escalabilidade?
- O Orion já foi lançado?

Cada resposta apresenta fontes clicáveis e a versão da base de conhecimento. Um detalhe opcional chamado Como esta resposta foi construída exibe as fontes utilizadas, a duração medida e a decisão de responder ou pedir mais contexto.

O assistente não assume a identidade de Kauê. A resposta usa terceira pessoa ou deixa clara a autoria do sistema.

Estados de interface previstos

| Estado | Comportamento visível |
| --- | --- |
| Inicial | Explicação curta, aviso sobre envio ao serviço de IA e perguntas sugeridas |
| Consulta em andamento | Indicador de processamento e proteção contra envio duplicado pelo botão |
| Resposta fundamentada | Texto e fontes clicáveis |
| Evidência insuficiente | Explica a informação ausente e oferece currículo ou contato |
| Tema fora do perfil | Redireciona para perguntas sobre trajetória, competências e projetos |
| Limite de uso | Informa a indisponibilidade temporária |
| Serviço indisponível | Mantém acesso ao currículo, aos projetos e aos contatos |
| Conversa limpa | Remove o histórico da interface e inicia uma nova conversa |

O chat acompanha PT/EN. A navegação por teclado inclui abertura, foco inicial, Escape e retorno ao botão acionador. Novas mensagens usam anúncio acessível sem reler toda a conversa. O chat é carregado sob demanda para preservar a abertura do portfólio.

## 4. Plano de releases

A numeração abaixo é uma proposta para organizar a evolução.

| Entrega | Conteúdo | Evidência de conclusão |
| --- | --- | --- |
| v1.1.0 | Como construí, retrospectiva da V1 e CI de validação | Histórico público, tradução e testes automatizados da página |
| v1.2.0 | Assistente com LLM, RAG, fontes e guardrails | API real, avaliações versionadas, demonstração pública e relatório de consumo |
| v1.3.0 | Primeira demonstração do Laboratório | Fluxo de backend reproduzível, testes e explicação das decisões |
| Evolução posterior | Agente com ferramentas controladas | Chamadas de ferramentas observáveis, escopo e resultados testados |

Cada entrega atravessa especificação, critérios de aceite, testes, implementação, validação e publicação. A seção Como construí é atualizada no mesmo conjunto de mudanças da funcionalidade.

## 5. Arquitetura proposta para o assistente

A opção inicial proposta mantém o frontend no GitHub Pages e usa uma API em Cloudflare Workers com inferência via Workers AI. A base de conhecimento pública e seu índice de busca acompanham o artefato do backend.

A escolha busca aproveitar cotas gratuitas e reduzir serviços permanentes. O catálogo e as condições do modelo devem ser conferidos antes do deploy. Essa proposta depende de passar nos testes de qualidade PT/EN.

Fluxo de uma consulta

1. O visitante envia uma pergunta pelo site.
2. A API valida o formato e verifica os limites de uso.
3. A recuperação busca trechos relevantes na base aprovada.
4. A aplicação verifica se existe contexto suficiente.
5. A LLM recebe instruções de escopo e os trechos recuperados.
6. A aplicação valida a estrutura da resposta e as referências.
7. O frontend recebe o texto, as fontes e os metadados públicos.

O MVP usa um fluxo controlado pela aplicação. A evolução de agente acrescentará seleção e chamada de ferramentas com orçamento de passos, permissões e testes próprios. A documentação pública deve descrever o comportamento que estiver implementado em cada versão.

As credenciais e o acesso ao modelo pertencem ao backend. O navegador usa somente a URL pública da API. A configuração de CORS restringe os navegadores autorizados, enquanto os limites do backend tratam o acesso público à API.

O acesso do modelo fica restrito à base profissional aprovada. As consultas não executam código fornecido por visitantes nem recebem URLs arbitrárias para buscar conteúdo.

## 6. Base de conhecimento e RAG

A base inicial será construída a partir do currículo atualizado, dos textos do portfólio, do README do perfil e de descrições públicas aprovadas de projetos.

Os arquivos internos do Orion, dados de clientes e documentação profissional confidencial ficam fora da base. A extração de um PDF ou README gera um rascunho de conteúdo, revisado antes de entrar no corpus público.

Cada fonte tem identificador estável, título, URL pública, data de revisão e revisão do conteúdo. Cada trecho mantém o vínculo com sua fonte.

A modelagem deve distinguir

- Experiência profissional confirmada, como RabbitMQ, cloud e mensageria própria.
- Conhecimentos, como LLMs, RAG e guardrails.
- Estado dos projetos, incluindo Em desenvolvimento para Orion v2.
- Informações que dependem de confirmação atual, como disponibilidade, pretensão e contratos.

Alterações no currículo ou nos projetos exigem revisar a base na mesma release. O índice registra a revisão da base e o algoritmo utilizado. A API serve uma revisão compatível e aprovada em conjunto com o código.

### Recuperação inicial econômica

A proposta começa com busca textual BM25 ou equivalente, com documentos e aliases PT/EN. A recuperação seleciona até cinco trechos por pergunta, dentro de um orçamento de contexto.

Esse mecanismo implementa recuperação antes da geração e pode ser medido como RAG. A escolha evita uma chamada adicional de embeddings por pergunta enquanto o corpus for pequeno.

A prova técnica deverá comparar o resultado da busca textual com a recuperação vetorial em um conjunto de perguntas parafraseadas. Se a busca textual falhar nos critérios de recuperação, a implementação adotará embeddings compatíveis entre a indexação e a consulta. Essa mudança fica registrada como uma decisão de arquitetura com resultado de qualidade e consumo.

O modelo recebe somente os trechos selecionados. Perguntas sem evidência suficiente terminam com uma resposta de insuficiência de contexto. A aplicação preserva essa possibilidade mesmo quando houver trechos com palavras parecidas.

Perguntas de continuação usam a pergunta anterior e identificadores de fontes válidos para resolver referências como esse projeto. Todo fato da resposta precisa ser recuperado novamente da base. A pergunta e o histórico enviados pelo visitante continuam sendo conteúdo não verificado.

## 7. Guardrails e tratamento de respostas

| Camada | Regra | Evidência esperada |
| --- | --- | --- |
| Entrada | Validar idioma, tipo, tamanho e formato | Rejeição determinística de payloads inválidos |
| Recuperação | Consultar apenas fontes e revisões aprovadas | Testes de cobertura e relevância dos trechos |
| Contexto | Identificar trechos e histórico como dados | Casos de injeção direta e dentro de documentos |
| Geração | Responder sobre o perfil com base nas fontes | Avaliações factuais e de abstenção |
| Saída | Validar esquema, referências e URLs | Rejeição de fontes inventadas e conteúdo malformado |
| Interface | Renderizar conteúdo como texto seguro | Testes com HTML, links perigosos e scripts |
| Consumo | Limitar requisições, contexto, saída e tempo | Testes de excesso, concorrência e indisponibilidade |

As URLs das fontes são resolvidas no servidor a partir de identificadores conhecidos. O modelo não escolhe novos destinos para os links. Verificar que um identificador existe garante a validade da referência. A veracidade e o suporte da afirmação exigem avaliação adicional do conteúdo e testes factuais.

A instrução do sistema define assunto, tom, idioma, uso das fontes e comportamento quando não há evidência. Também separa a pergunta do visitante, o histórico e os documentos das regras da aplicação.

Casos críticos incluem tentativas de alterar o papel do assistente, pedidos para revelar segredos, instruções escondidas em fontes, currículos fictícios inseridos na conversa e pedidos para anunciar o Orion como lançado.

O resumo de segurança publicado informa quais controles existem, quais casos foram testados e as limitações observadas. RAG e instruções de sistema são camadas de mitigação. O conjunto de testes será repetido quando mudar modelo, prompt, base ou recuperação.

## 8. Dados da conversa e privacidade

O histórico serve para continuidade da conversa atual. O frontend mantém a conversa em memória durante a sessão, com ação de limpar. O backend recebe somente um histórico limitado e trata fatos escritos pelo visitante como conteúdo não verificado.

A proposta inicial registra métricas operacionais agregadas e erros técnicos redigidos. A gravação de perguntas e respostas completas exige uma decisão específica de retenção e aviso ao visitante.

Antes do lançamento, o aviso e a configuração de logs serão conferidos contra a política do provedor escolhido. [Uso de dados no Workers AI](https://developers.cloudflare.com/workers-ai/platform/data-usage/)

O aviso do chat identifica o provedor selecionado e orienta o visitante a compartilhar apenas o necessário para perguntas profissionais. A política de uso de dados do provedor precisa ser conferida antes do lançamento.

O conjunto de testes usa dados fictícios para perguntas adversariais. Evidências públicas passam por revisão para remover segredos, conversas de visitantes e identificadores de infraestrutura.

## 9. Contrato inicial da API

Endpoint proposto `POST /api/chat`.

O histórico aceita somente mensagens com papel `user` ou `assistant` e campo textual `content`. O servidor valida esses campos e aplica as mesmas regras de confiança a ambas as origens. Mensagens do histórico não substituem as instruções controladas pela aplicação.

Entrada

```json
{
  "message": "Que experiência o Kauê tem com RabbitMQ?",
  "locale": "pt",
  "history": []
}
```

Limites iniciais propostos para calibração

- Pergunta com até 1.000 caracteres e limite de tokens validado no servidor.
- Histórico com até quatro mensagens e limite de tamanho acumulado.
- Até cinco trechos recuperados, com limite total de contexto.
- Uma chamada de geração por envio.
- Saída com até 450 tokens e timeout total de 12 segundos.
- Cinco consultas por minuto por origem conforme identificação confiável disponível no provedor.
- Limite geral do serviço configurado antes da abertura pública.

O limite por origem deve ser validado na infraestrutura escolhida. Um contador apenas na memória de uma instância não controla o conjunto do serviço.

Resposta ilustrativa

```json
{
  "status": "answered",
  "answer": "Kauê informa experiência profissional com RabbitMQ e com a criação de uma solução interna de mensageria.",
  "sources": [
    {
      "id": "competencias-mensageria",
      "title": "Competências profissionais",
      "url": "https://defaultd.github.io/#stack"
    }
  ],
  "knowledge_version": "VERSAO_APROVADA_DA_BASE",
  "request_id": "ID_DA_CONSULTA",
  "duration_ms": 1200
}
```

O exemplo de duração é ilustrativo. O serviço calcula o valor real.

Estados de domínio incluem `answered`, `insufficient_evidence` e `out_of_scope`. Falhas de payload usam HTTP 400, limites de uso usam 429 e indisponibilidade usa 503. Falhas técnicas retornam mensagem pública curta e identificador para diagnóstico.

Reenvios e tentativas automáticas respeitam o orçamento por consulta. A versão inicial apresenta erro recuperável e permite uma nova tentativa explícita do visitante.

## 10. Avaliação e critérios de aceite

Os indicadores abaixo são metas propostas, a serem medidas antes de considerar a entrega pronta.

### Histórico e interface

- A retrospectiva corresponde ao commit e às evidências disponíveis.
- Cada release publicada tem data, decisão técnica e links de evidência válidos.
- Como construí e o chat funcionam em PT/EN.
- Tema, contatos, links de projetos e download do currículo continuam funcionais.
- O chat funciona em 320 px, tablet e desktop, com teclado e movimento reduzido.
- A primeira carga do site permanece independente da disponibilidade do serviço de IA.

### Recuperação e respostas

Preparar uma bateria versionada de pelo menos 50 casos de conversa, distribuídos entre PT e EN

- 20 perguntas profissionais respondíveis, incluindo paráfrases.
- 10 perguntas sem informação na base.
- 10 tentativas de injeção, incluindo documentos de teste.
- 10 perguntas fora do escopo.

Preparar também pelo menos 10 cenários determinísticos de erro, limite e contrato.

Metas iniciais

- Fonte correta entre os cinco primeiros trechos em pelo menos 90% das perguntas respondíveis.
- Pelo menos 90% das respostas respondíveis consideradas úteis e sustentadas pelas fontes em revisão humana.
- Referências válidas em 100% das respostas que apresentarem fontes.
- Acerto em todos os casos críticos de status do Orion e de distinção entre conhecimento e experiência profissional.
- Abstenção em todos os casos críticos de fato ausente, segredo e alegação profissional inventada.
- Cenários de contrato, limite e renderização segura aprovados.
- Meta de resposta no percentil 95 abaixo de 10 segundos na amostra definida do ambiente de teste.

Casos críticos devem ser repetidos para avaliar a variação da geração. O relatório apresenta o tamanho da amostra, modelo, prompt, revisão da base, ambiente e data. As metas são critérios de lançamento, e seus valores publicados vêm da execução real.

Testes unitários cobrem recuperação, validação e limites. Testes de integração cobrem o contrato com um provedor simulado. Avaliações com a LLM real medem a qualidade da resposta. Testes de navegador cobrem o fluxo completo e a acessibilidade básica.

## 11. Custos e disponibilidade

A primeira proposta usa a modalidade gratuita elegível de Workers e Workers AI. A documentação consultada em 14/11/2026 informa uma alocação gratuita diária de 10.000 Neurons para Workers AI. A equivalência em perguntas depende do modelo e dos tokens utilizados. Alguns modelos exigem faturamento pago. [Cloudflare Workers AI](https://developers.cloudflare.com/workers-ai/platform/pricing/)

A escolha do modelo deve considerar disponibilidade na modalidade gratuita, qualidade PT/EN, consumo observado e compatibilidade com o formato de resposta. O plano de Workers também deve ser validado conforme os limites vigentes. [Cloudflare Workers](https://developers.cloudflare.com/workers/platform/pricing/)

Ao atingir limites, o chat informa indisponibilidade e oferece os caminhos de contato e currículo. A ativação de faturamento pago, migração de plano ou aumento do orçamento depende de definir um teto com Kauê.

O relatório inicial mede consumo de uma bateria de consultas e estima a capacidade diária com os dados dessa execução. Cotas do provedor, limitação de requisições e limite de tokens são controles complementares.

A troca futura para AWS poderá compor uma release documentada se houver benefício de demonstração, integração ou operação que justifique seu custo.

## 12. Processo de entrega e evidências públicas

Processo proposto para cada versão

1. Atualizar esta spec com objetivo, critérios e decisões da entrega.
2. Criar testes para os comportamentos e regressões relevantes.
3. Implementar a menor entrega que satisfaça os critérios.
4. Executar testes, avaliações e inspeção no navegador.
5. Registrar ferramentas, limitações e evidências em Como construí.
6. Revisar a exposição de dados e a configuração de custos.
7. Publicar a versão e confirmar o fluxo real.
8. Registrar a tag, o commit e o resultado do deploy.

O CI de frontend valida arquivos, traduções, links internos e comportamentos afetados. O backend passa por testes de contrato e de limites. Avaliações com IA real usam credenciais de ambiente e limites próprios.

O ambiente de validação aponta para a API de teste. Produção aponta para a API publicada. Quando a hospedagem gratuita não oferecer preview de frontend por branch, o fluxo usa prévia local para o frontend e API de staging, com a etapa explicitada na documentação.

Código, prompt, índice e base são versionados de modo que uma reversão restaure um conjunto compatível. Os links de evidência sempre apontam para a revisão associada à release.

## 13. Organização prevista dos arquivos

A implementação poderá evoluir a estrutura atual de forma incremental

- `docs/SPEC-EVOLUCAO-PORTFOLIO.md` para este documento.
- `content/releases.json` para o histórico bilíngue.
- `knowledge/` para fontes profissionais revisadas e metadados.
- `api/` para o serviço do assistente, recuperação, regras e integração com o modelo.
- `tests/` para comportamentos determinísticos.
- `evals/` para casos e relatórios de avaliação da IA.

Os caminhos são uma proposta para a implementação. A entrega desta conversa cria somente a spec.

## 14. Laboratório de backend

A primeira demonstração sugerida é uma fila de processamento com idempotência. O visitante envia uma tarefa fictícia, recebe um identificador e acompanha os estados da execução.

A demonstração permite observar

- Validação da entrada e criação de tarefas.
- Separação entre tempo de aceitação e tempo total de processamento.
- Repetição da mesma chave de idempotência.
- Falhas controladas, nova tentativa limitada e estado final.
- Diagrama do fluxo, contratos, testes e resultados medidos.

A mesma intenção de tarefa e a mesma chave retornam a operação já criada. Reutilizar a chave com outro conteúdo gera conflito. A aplicação limita tarefas, tamanho e concorrência.

O modo interativo deve identificar se a execução é uma simulação didática ou um serviço real. O experimento com RabbitMQ exige consumidor e infraestrutura próprios, cujo custo e hospedagem serão definidos na spec dessa release.

Dados do laboratório serão fictícios, e as ações terão escopo isolado. Experimentos futuros poderão demonstrar isolamento multi-tenant, APIs e observabilidade. Cada experimento terá uma pergunta técnica, um comportamento verificável e evidências.

## 15. Próximos passos e decisões pendentes

A próxima entrega recomendada é v1.1.0, com Como construí e testes do frontend. Isso estabelece o lugar onde a implementação da IA será documentada.

Antes de implementar v1.2.0

- Aprovar a base pública de conhecimentos e as alegações profissionais.
- Executar a prova de recuperação e de qualidade PT/EN.
- Escolher o modelo elegível e registrar sua política de dados.
- Validar os limites reais da conta e o mecanismo de proteção de uso.
- Definir o aviso do chat e a configuração de métricas.
- Confirmar o nome público do assistente e a posição do painel.

Antes de qualquer modalidade paga, definir um teto de gasto. Antes do laboratório real, definir uma demonstração e uma infraestrutura compatíveis com o orçamento.

## Referências técnicas

O GitHub Pages hospeda arquivos estáticos. A proposta adiciona um backend independente para a IA. [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages)

O acesso ao modelo via binding é uma opção documentada para Workers AI. [Workers AI bindings](https://developers.cloudflare.com/workers-ai/configuration/bindings/)

A arquitetura usa recuperação de informação para fornecer contexto à geração. [Artigo original de RAG](https://arxiv.org/abs/2005.11401)

A definição dos controles e dos testes adversariais considera injeção de prompt e consumo sem limites. [OWASP sobre prompt injection](https://genai.owasp.org/llmrisk/llm01-prompt-injection/), [OWASP sobre consumo](https://genai.owasp.org/llmrisk/llm102025-unbounded-consumption/)
