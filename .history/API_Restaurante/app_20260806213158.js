const destaquesContainer = document.getElementById("destaques-showcase");

const cardImage = document.querySelector('.card-image');
const category = document.querySelector('.card-category');
const title = document.querySelector('.card-title');
const desc = document.querySelector('.card-desc');
const price = document.querySelector('.price');

async function loadFeaturedProducts()
{
    const res = await fetch('https://api-restaurante-5iqb.onrender.com/api/produtos')

    let data = await res.json();
    try
    {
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


        if(data.Error)
        {
            throw new Error("LoadFeaturedProduct");
        }
    }
    catch(erro)
    {
        console.error(erro);
    }
}


async function loadProductDetail() 
{
    const params = new URLSearchParams(window.location.search).get("id");

    const res = await fetch(`https://api-restaurante-5iqb.onrender.com/api/produtos/${params}`)
    const data = await res.json();

    const resAll = await fetch('https://api-restaurante-5iqb.onrender.com/api/produtos')

    const dataAll = await resAll.json();

    try
    {
        const infoPrato = document.querySelector(".detail-container");

        let html = `
            <img src="${data.imagem}" alt="Nome do Produto" class="detail-image" onerror="this.src='${data.imagem}'">
                <div class="detail-info">
                    <span class="badge">${data.categoria}</span>
                    <h1 style="margin-top: 1rem; font-size: 2.5rem;">${data.nome}</h1>
                    <p class="detail-price">R$ ${data.preco}</p>
                    <p style="font-size: 1.1rem; color: var(--text-muted); margin-bottom: 2rem;">
                        ${data.descricao};
                    </p>
                    <p style="color: var(--text-muted); font-size: 0.9rem">ID: ${data.id}</p>
                    <p style="color: var(--primary-color); margin-top: 10px"><i class="fas fa-star"></i> Item em Destaque</p>
                </div>
                `

        infoPrato.innerHTML = html;

        const suggestPrato = document.querySelector("#sugestoes-grid");

        let htmlAll = " ";
        let i = 0;

        dataAll.forEach(product => 
        {
            if(product.categoria === data.categoria && product.id !== data.id)
            {
                htmlAll+= `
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

                console.log(product)
                i++;

                if(i >= 3)
                {
                    return true;
                }
            }
        });

        suggestPrato.innerHTML = htmlAll;

        if(data.Error)
        {
            throw new Error("LoadProductDetail");
        }

        if(dataAll.Error)
        {
            throw new Error("LoadProductDetail ALLLLL");
        }
    }
    catch(erro)
    {
        console.error(erro)
    }
}

async function loadMenu()
{ 
    const resTotal = await fetch('https://api-restaurante-5iqb.onrender.com/api/stats');
    let dataTotal = await resTotal.json();


    const resCategoria = await fetch('https://api-restaurante-5iqb.onrender.com/api/categorias');
    let dataCategoria = await resCategoria.json();

    const dataAll = maiorMenorPreco()

    console.log(dataAll);
    console.log(dataTotal);
    console.log(dataCategoria);

    try
    {
        const cardPrato = document.querySelector("#catalogo-wrapper");

        let html = " ";
        let i = 1;

        dataCategoria.forEach(categoria =>
        {

            let chave = "total_" + categoria.value.toLowerCase().replace(/ /g,"_");
            console.log(chave);
            html +=`
            <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #333; padding-bottom: 1rem; margin-bottom: 2rem;">
                <h2>${categoria.value} <span style="font-size: 1rem; color: #888; font-weight: normal;"> - ${dataTotal[chave]} itens</span></h2>
                <select class="seletor-ordem" style="padding: 0.5rem; border-radius: 4px; border: 1px solid #444; background-color: #222; color: #fff;">
                    <option value="asc">Menor Preço</option>
                    <option value="desc">Maior Preço</option>
                </select>
            </div>

            <div class="grid">
            `
            i++;

            dataAll.forEach(product  =>
            {
                //console.log(JSON.stringify(product, null, 2));
                if(product.categoria === categoria.value)
                {
                    console.log("aqui")
                    html +=`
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
                }
            }
            );

            html+=`
                </div>
            </div>
            `
        }
        );

        cardPrato.innerHTML = html;
        
    }
    catch(erro)
    {
        console.error(erro);
    }
}

const maiorMenorPreco = document.querySelectorAll(".seletor-ordem").forEach(select =>
{
    select.addEventListener("change", e => {
        if(maiorMenorPreco.value === "asc")
        {
            const dataAsc = dataAll.sort((a,b) => a.preco+b.preco);
            return dataAsc
        }
        else
        {
            const dataDesc = dataAll.sort((a,b) => a.preco-b.preco)
            return dataDesc
        }
        })
}
)

maiorMenorPreco.addEventListener('change', async () =>
{
    const resAll = await fetch('https://api-restaurante-5iqb.onrender.com/api/produtos')
    const dataAll = await resAll.json();

    if(maiorMenorPreco.value === "asc")
    {
        const dataAsc = dataAll.sort((a,b) => a.preco+b.preco);
        return dataAsc
    }
    else
    {
        const dataDesc = dataAll.sort((a,b) => a.preco-b.preco)
        return dataDesc
    }
})