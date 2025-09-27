const searchBtn = document.getElementById('search-button');
const creature_name = document.getElementById('creature-name');
const creature_id = document.getElementById('creature-id');
const weight = document.getElementById('weight');
const height = document.getElementById('height');
const types = document.getElementById('types');
const hp = document.getElementById('hp');
const attack = document.getElementById('attack');
const defense = document.getElementById('defense');
const special_attack = document.getElementById('special-attack');
const special_defense = document.getElementById('special-defense');
const speed = document.getElementById('speed');
const special_name = document.getElementById('special-name');
const special_description = document.getElementById('special-description');
const searchSection=document.querySelector('.searchSection')

searchSection.addEventListener('submit', async (e) => {
    e.preventDefault();
    try {

        const inputVal = document.getElementById('search-input').value.trim().toLowerCase();
        const data = await getCreatures(inputVal)
        console.log(data)
        creature_name.innerText = data.name
        creature_id.innerText = `#${data.id}`
        weight.innerText = `Weight: ${data.weight}`
        height.innerText = `Height: ${data.height}`
        types.innerHTML = data['types'].map(value => `<p class="types ${value.name}">${value.name}</p>`).join(" ")
        hp.innerText = data['stats'][0]['base_stat']
        attack.innerText = data['stats'][1]['base_stat']
        defense.innerText = data['stats'][2]['base_stat']
        special_attack.innerText = data['stats'][3]['base_stat']
        special_defense.innerText = data['stats'][4]['base_stat']
        speed.innerText = data['stats'][5]['base_stat']
        special_name.innerText = data['special']['name']
        special_description.innerText = data['special']['description']
    } catch (error) {
        alert(error.message);
    }

})

async function getCreatures(id) {
    const response = await fetch(`https://rpg-creature-api.freecodecamp.rocks/api/creature/${id}`)
    if (!response.ok) {
        throw new Error('Creature not found')
    }
    const data = await response.json();
    return data
}