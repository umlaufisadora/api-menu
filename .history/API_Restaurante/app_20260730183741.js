const destaquesContainer = document.getElementById("destaques-showcase");

async function carregarDestaques() {

    const res = [] = await fetch('https://api-restaurante-5iqb.onrender.com/api/produtos')

    const data = await res.json();

    console.log(data);

    return data;
}

const showDestaques = async() =>
{
    let data = [] = destaques();

    data = data.splice(0,6);

}