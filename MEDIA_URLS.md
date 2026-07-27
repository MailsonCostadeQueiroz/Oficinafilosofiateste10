# URLs dos Arquivos de Mídia - Oficina de Filosofia

## Imagens

| Nome do Arquivo | URL CDN |
|---|---|
| filosofia.jpeg | https://files.manuscdn.com/user_upload_by_module/session_file/310519663280587102/mNTtPJqkWtRWbCTH.jpeg |
| símbolo.jpeg | https://files.manuscdn.com/user_upload_by_module/session_file/310519663280587102/tHmVbJvwZxHziHqb.jpeg |
| fundo.png | https://files.manuscdn.com/user_upload_by_module/session_file/310519663280587102/OrcgAZFfltGCfRLp.png |
| objetivo.png | https://files.manuscdn.com/user_upload_by_module/session_file/310519663280587102/AlDGTOchbLnxROcM.png |
| bauman.jpg | https://files.manuscdn.com/user_upload_by_module/session_file/310519663280587102/UIyeoUWyCyXyIpVk.jpg |
| heidegger.jpg | https://files.manuscdn.com/user_upload_by_module/session_file/310519663280587102/XpGElxSgarzQrFVn.jpg |
| levy.png | https://files.manuscdn.com/user_upload_by_module/session_file/310519663280587102/DneIgoGkwvMPTzWi.png |

## Vídeos

| Nome do Arquivo | URL CDN |
|---|---|
| video1.mp4 | https://files.manuscdn.com/user_upload_by_module/session_file/310519663280587102/tIJPIEmXdQvohAoP.mp4 |
| video2.mp4 | https://files.manuscdn.com/user_upload_by_module/session_file/310519663280587102/fWPrvllnogqzoRNm.mp4 |
| video3.mp4 | https://files.manuscdn.com/user_upload_by_module/session_file/310519663280587102/WhPpwNQDzIQUoxas.mp4 |

## Como Usar

Substitua as referências locais pelos URLs acima nos arquivos do projeto:

- `Momento1.tsx` - usar video1.mp4, video2.mp4, video3.mp4
- `Home.tsx` - usar filosofia.jpeg
- `Objetivo.tsx` - usar objetivo.png
- `Apresentacao.tsx` - usar símbolo.jpeg
- Páginas com filósofos - usar bauman.jpg, heidegger.jpg, levy.png
- Layout geral - usar fundo.png

**Exemplo de uso em React:**
```jsx
<img src="https://files.manuscdn.com/user_upload_by_module/session_file/310519663280587102/mNTtPJqkWtRWbCTH.jpeg" alt="Filosofia" />
<video src="https://files.manuscdn.com/user_upload_by_module/session_file/310519663280587102/tIJPIEmXdQvohAoP.mp4" />
```
