const destaquesContainer = document.getElementById("destaques-showcase");

async function carregarDestaques(params) {
    destaques = async () =>{
}
    const res = [] = await fetch('https://api-restaurante-5iqb.onrender.com/api/produtos')
    .then(response => response.json())
    .then(data => console.log(data));

    const data = await res.json();

    return data;
}

const showDestaques = async() =>
{
    let data = [] = destaques();

    data = data.splice(0,6);

    const cardImage = document.getElementsByClassName('card-image');
    const category = document.getElementsByClassName('card-category');
    const title = document.getElementsByClassName('card-title');
    const desc = document.getElementsByClassName('card-desc');
    const price = document.getElementsByClassName('price');
}