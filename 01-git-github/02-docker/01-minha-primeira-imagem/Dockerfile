FROM nginx:alpine
##Criando um diretorio de trabalho:
WORKDIR /usr/share/nginx/html
##Copiando o arquivo index.html para dentro do container: - assim não uso o padrão do container e passo a usar o meu
RUN rm -f index.html
##Aqui estou tirando o outro para usar o meu local. Na parte de baixo estou copiando o arq. local para dentro do container
COPY index.html .
##Documentando que essa imagem estará exposta na porta 80 do meu container. Isso aqui é apenas uma documentação, não é um comando que vai rodar. Ele serve para informar que essa imagem estará exposta na porta 80 do meu container.
EXPOSE 80
##Procurar o que é esse comando e o que ele faz. Ele é o comando que vai rodar quando eu iniciar o container. Ele vai rodar o nginx e vai rodar em primeiro plano, ou seja, não vai rodar em background. Defininco o comportamento padrão do meu container. Se eu não passar nenhum comando, ele vai rodar o nginx e vai rodar em primeiro plano.
CMD ["nginx", "-g", "daemon off;"]
##Docker buil -t -t minha-primeira-imagem .  -> esse comando vai criar a imagem a partir do Dockerfile que está no diretório atual. O ponto final indica que o Dockerfile está no diretório atual. O -t é para dar um nome para a imagem, nesse caso, minha-primeira-imagem.
##Precisa criar uma conta docker hub para poder subir a imagem para o docker hub. Depois de criar a conta, precisa fazer login no docker hub usando o comando docker login. Depois de logar, precisa dar um tag na imagem para poder subir para o docker hub. O comando para dar tag na imagem é: docker tag minha-primeira-imagem <seu-usuario-docker-hub>/minha-primeira-imagem. Depois de dar o tag, precisa subir a imagem para o docker hub usando o comando: docker push <seu-usuario-docker-hub>/minha-primeira-imagem.
## Ele criou várias camadas montando a imagem. Cada comando do Dockerfile cria uma camada na imagem. O Docker usa essas camadas para otimizar o armazenamento e a transferência de imagens. Se uma camada não mudar, o Docker pode reutilizá-la em vez de recriá-la, economizando tempo e espaço.
