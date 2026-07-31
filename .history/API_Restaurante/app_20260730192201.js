const destaquesContainer = document.getElementById("destaques-showcase");

const cardImage = document.querySelector('.card-image');
const category = document.querySelector('.card-category');
const title = document.querySelector('.card-title');
const desc = document.querySelector('.card-desc');
const price = document.querySelector('.price');
let html = "";

async function loadFeaturedProducts() {

    const res = await fetch('https://api-restaurante-5iqb.onrender.com/api/produtos')

    const data = await res.json();

    console.log(data);

    return data;
}

const showFeatured = async() =>
{
    try
    {

        let data = await loadFeaturedProducts();
        data = data.reverse();
        console.log(data);
        //cardImage.innerText = data.imagem;

        let html = "";
    
        data.forEach(product => {
            if(product.destacado === true)
            {
                `
                <div class="card" onclick="window.location.href='detail.html?id=${product.id}'" style="cursos:pointer">
                    <img src="${product.imagem} alt="Nome do Produto" class="card-image" onerror="this.src='https://placehold.co/300x200?text=Sem+Imagem'">
                    <div class="card-body">
                        <span class="card-category text-muted">${product.categoria}</span>
                        <h3 class="card-title">${product.nome}</h3>
                        <p class="card-desc">${product.descricao}</p>
                        <div class="card-footer>
                            <span class="price">R$ ${product.preco}</span>
                            <button class="btn btn-secondary" onclick="event.stopPropagation(); window.location.href='detail.html?id=${product.id}'">
                                Ver Mais
                            </button>
                        </div>
                    </div>
                </div>
                `
                        destaquesContainer.innerHTML = html;


                console.log(product.id);
            }
        });
        // title.innerText = data[0].nome;
        // category.innerText = data[0].categoria;
        // cardImage.src = data[0].imagem;
        // desc.innerText = data[0].descricao;
        // price.innerText = `R$ ${data[0].preco}`;

        // console.log(data[0])

        destaquesContainer.innerHTML = html;
    }
    catch(erro)
    {
        console.error("Socorrooo")
    }
}

