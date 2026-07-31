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

const showDestaques = async() =>
{
    try

    let data = [] = loadFeaturedProducts();

    data = data.splice(0,6);

    console.log(data);
    // try
    // {
    //     cardImage.innerText = data.imagem
    // }
    // catch(erro)
    // {
    //     console.error("Socorrooo")
    // }
}

