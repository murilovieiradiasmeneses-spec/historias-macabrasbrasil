# Não Leia Depois da Meia-Noite

Landing page estática completa, com checkout Cakto, imagens e fontes locais.

## Dados já configurados

- E-book: Não Leia Depois da Meia-Noite: 50 Histórias de Terror
- Valor de apresentação: R$ 29,90
- Checkout: https://pay.cakto.com.br/366dtqg_1378060

## GitHub e Vercel

1. Extraia o ZIP no seu computador.
2. Crie um repositório no GitHub e envie todos os arquivos extraídos, mantendo `index.html`, `styles.css`, `script.js`, `config.js`, `vercel.json` e a pasta `assets` na raiz do repositório.
3. Na Vercel, importe o repositório. Selecione o preset **Other**.
4. Deixe Root Directory na raiz (vazio), comandos de instalação e build vazios, e Output Directory como `.`. O arquivo `vercel.json` já define o modo estático e a saída correta.
5. Publique. Não há dependências para instalar ou variáveis de ambiente para configurar.

O projeto também pode ser servido por qualquer hospedagem de arquivos estáticos. Os links e imagens usam caminhos relativos.

## Alterações

O preço e o link de pagamento ficam em `config.js`. O endereço também está no botão de compra do HTML para funcionar sem JavaScript. Ao mudar o link, atualize os dois lugares. Textos em `index.html`, visual em `styles.css`.

## Conteúdo

O ZIP inclui a landing page e imagens de divulgação. O e-book completo não fica público no site: deve ser entregue aos compradores pela plataforma de venda.

As fontes locais acompanham sua licença em `assets/FONT-LICENSE.txt`.

## Se aparecer 404

Confirme que `index.html` aparece diretamente na página inicial do repositório, ao lado de `vercel.json`. Ao enviar pelo GitHub, selecione os arquivos de dentro da pasta extraída; não envie só o ZIP ou a pasta que envolve os arquivos. Depois faça Redeploy na Vercel.
