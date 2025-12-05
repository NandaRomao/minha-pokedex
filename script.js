let offset = 0;
const limit = 10;
const maxPokemons = 151;
let isLoading = false;

// Função para buscar pokémons da API
async function fetchPokemons(offset, limit) {
    const url = `https://pokeapi.co/api/v2/pokemon?offset=${offset}&limit=${limit}`;
    const response = await fetch(url);
    const data = await response.json();
    return data.results;
}

// Função para buscar detalhes de um pokémon
async function fetchPokemonDetails(url) {
    const response = await fetch(url);
    const data = await response.json();
    return {
        id: data.id,
        name: data.name,
        types: data.types.map(t => t.type.name),
        image: data.sprites.other.dream_world.front_default || data.sprites.front_default
    };
}

// Função para exibir os pokémons
async function displayPokemons() {
    if (isLoading) return;
    isLoading = true;
    
    const pokedex = document.getElementById('pokedex');
    const pokemonList = await fetchPokemons(offset, limit);
    
    for (const pokemon of pokemonList) {
        const details = await fetchPokemonDetails(pokemon.url);
        const card = document.createElement('div');
        card.className = `pokemon-card ${details.types[0]}`;
        card.innerHTML = `
            <img src="${details.image}" alt="${details.name}">
            <h3>${details.name}</h3>
            <div class="types">
                ${details.types.map(type => `<span class="type ${type}">${type}</span>`).join('')}
            </div>
            <p class="number">#${details.id.toString().padStart(3, '0')}</p>
        `;
        pokedex.appendChild(card);
    }
    
    // Atualiza offset para próxima página
    offset += limit;
    
    // Cria botão apenas uma vez, no final da primeira carga
    if (offset === limit && !document.getElementById('loadMoreButton')) {
        addLoadMoreButton();
    }
    
    // Remove botão se chegou no limite
    if (offset >= maxPokemons && document.getElementById('loadMoreButton')) {
        document.getElementById('loadMoreButton').remove();
    }
    
    isLoading = false;
}

// Botão "Carregar Mais"
function addLoadMoreButton() {
    const container = document.querySelector('.container');
    const button = document.createElement('button');
    button.id = 'loadMoreButton';
    button.textContent = 'Carregar Mais';
    button.onclick = displayPokemons;
    container.appendChild(button);
}

// Inicializar
document.addEventListener('DOMContentLoaded', () => {
    displayPokemons();
});