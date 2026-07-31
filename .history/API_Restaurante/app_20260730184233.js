const destaquesContainer = document.getElementById("destaques-showcase");

const cardImage = document.getElementsByClassName('card-image');
const category = document.getElementsByClassName('card-category');
const title = document.getElementsByClassName('card-title');
const desc = document.getElementsByClassName('card-desc');
const price = document.getElementsByClassName('price');
const cardImage = document.getElementsByClassName('card-image');
    const category = document.getElementsByClassName('card-category');
    const title = document.getElementsByClassName('card-title');
    const desc = document.getElementsByClassName('card-desc');
    const price = document.getElementsByClassName('price');
const showDestaques = async() =>
{
    let data = [] = destaques();

    data = data.splice(0,6);

    try
    {
        cardImage.innerText = data.imagem
    }
    catch(erro)
    {
        console.error("Socorrooo")
    }
}