const destaquesContainer = document.getElementById("destaques-showcase");

const cardImage = document.getElementsByClassName('card-image');
const category = document.getElementsByClassName('card-category');
const title = document.getElementsByClassName('card-title');
const desc = document.getElementsByClassName('card-desc');
const price = document.getElementsByClassName('price');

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
        //console.log(data);
        //cardImage.innerText = data.imagem;

        title.innerText = data[0].nome
        cardImage.src = data[0].imagem

        console.log(data[0])
    }
    catch(erro)
    {
        console.error("Socorrooo")
    }
}

