# Deixe Sua Marca

Estúdio de avatares no navegador. Monte um personagem, escreva uma mensagem e veja o resultado numa cartinha enquanto edita.

[Experimentar a demo](https://iuryxavielpereira.github.io/portfolio-iury/demos/deixe-sua-marca/)

## O que dá para fazer

- Personalizar cabelo, olhos, sobrancelhas, boca, roupa, barba e tom de pele.
- Experimentar opções antes de confirmar a seleção e alterar as cores com paletas ou pelo seletor de cor.
- Adicionar nome e mensagem, escolher a cor da cartinha e acompanhar a prévia em tempo real.

A versão pública é estática: não exige conta, chaves de API ou banco de dados. As escolhas ficam no estado do navegador enquanto a página está aberta. Ao recarregar, elas são reiniciadas. Não há galeria compartilhada, salvamento ou exportação de imagem nesta versão.

## Como foi feito

- **React 18 + Vite:** interface em componentes e build estático.
- **DiceBear Avataaars:** gera o avatar em SVG no navegador a partir de uma semente e das opções escolhidas.
- **React Router:** a home fica em `/#/` e o editor em `/#/create`. A navegação por hash dispensa regras de redirecionamento no servidor estático.
- **React Colorful:** fornece o seletor de cor. Os controles do editor atualizam o avatar e a cartinha sem recarregar a página.
- **CSS:** organiza a prévia e os controles em layouts para desktop e celular.

| Caminho | Responsabilidade |
| --- | --- |
| `src/pages/Home` | Introdução e exemplo de cartinha |
| `src/pages/Create` | Estado, controles e prévia do editor |
| `src/components` | Cartinha, campos, seletores e cabeçalho |
| `src/utils` | Opções e rótulos de avatar e cartinha |
| `vite.config.js` | Configuração do build com caminhos relativos para hospedagem em subpastas |

## Como rodar

Requisitos: Node.js **26.x**, npm e Git. Na pasta do projeto, execute:

~~~sh
git clone https://github.com/IuryXavielPereira/deixe-sua-marca-publico.git
cd deixe-sua-marca-publico
npm ci
npm run dev
~~~

Abra o endereço indicado pelo Vite. Para gerar e conferir a versão de produção:

~~~sh
npm run build
npm run preview
~~~

O build sai em `dist/`. A prévia serve apenas para conferir o build localmente, não para hospedar o site em produção.

## Como testar

Esta versão não tem suíte automatizada nem script `npm test`. Use `npm run build` como verificação de compilação e confira na prévia:

1. Abra a home e clique em **Criar meu avatar**.
2. Alterne opções de aparência e confirme que a imagem muda.
3. Preencha nome e mensagem e troque a cor da cartinha. Confira a atualização na prévia.
4. Teste em tela estreita e recarregue o editor diretamente em `/#/create`. A rota deve abrir e as escolhas anteriores devem voltar ao estado inicial.

Esta é uma cópia pública independente do histórico de desenvolvimento privado.
