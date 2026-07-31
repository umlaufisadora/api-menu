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

async function loadFeaturedProducts()()
{
    const res = await fetch('https://api-restaurante-5iqb.onrender.com/api/produtos')

    const data = await res.json();
    try
    {

        let data = await loadFeaturedProducts();
        data = data.sort((a,b) => a.preco - b.preco);
        console.log(data);

        let html = " ";
    
        data.forEach(product => 
        {
            if(product.destacado === true)
            {
                html+= `
                <div class="card" onclick="window.location.href='detail.html?id=${product.id}'" style="cursos:pointer">
                    <img src="${product.imagem}" alt="Nome do Produto" class="card-image" onerror="this.src='${product.imagem}'">
                    <div class="card-body">
                        <span class="card-category text-muted">${product.categoria}</span>
                        <h3 class="card-title">${product.nome}</h3>
                        <p class="card-desc">${product.descricao}</p>
                        <div class="card-footer">
                            <span class="price">R$ ${product.preco}</span>
                            <button class="btn btn-secondary" onclick="event.stopPropagation(); window.location.href='detail.html?id=${product.id}'">
                                Ver Mais
                            </button>
                        </div>
                    </div>
                </div>
                `


                console.log(product.id);
            }
        });

        destaquesContainer.innerHTML = html;
    }
    catch(erro)
    {
        console.error(erro);
    }
}

const btnSecondary = document.querySelector(".btn-seconday");

btnSecondary.addEventListener('click', () =>
{
    showDetails();
});

async function loadProductDetail() 
{
    const params = new URLSearchParams(window.location.search).get("id");

    const res = await fetch(`https://api-restaurante-5iqb.onrender.com/api/produtos/${params}`)
    const data = await res.json();
}