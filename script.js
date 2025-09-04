async function buscarPersonagem() {
  const nome = document.getElementById("busca").value.trim();
  const container = document.getElementById("container");
  container.innerHTML = "<p>Carregando...</p>";

  try {
    const resposta = await fetch("https://rickandmortyapi.com/graphql", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        query: `
          query {
            characters(filter: { name: "${nome}" }) {
              results {
                name
                status
                species
                gender
                image
              }
            }
          }
        `
      })
    });

    const json = await resposta.json();
    container.innerHTML = "";

    if (json.data.characters && json.data.characters.results.length > 0) {
      json.data.characters.results.forEach(p => {
        const div = document.createElement("div");
        div.classList.add("post");
        div.innerHTML = `
          <h3>${p.name}</h3>
          <img src="${p.image}" alt="${p.name}" width="150" style="border-radius:8px">
          <p><strong>Status:</strong> ${p.status}</p>
          <p><strong>Espécie:</strong> ${p.species}</p>
          <p><strong>Gênero:</strong> ${p.gender}</p>
        `;
        container.appendChild(div);
      });
    } else {
      container.innerHTML = "<p>Nenhum personagem encontrado.</p>";
    }
  } catch (erro) {
    console.error("Erro na consulta GraphQL:", erro);
    container.innerHTML = "<p>Erro ao buscar dados.</p>";
  }
}

// Carregar alguns personagens iniciais
async function carregarIniciais() {
  const container = document.getElementById("container");
  container.innerHTML = "<p>Carregando...</p>";

  const resposta = await fetch("https://rickandmortyapi.com/graphql", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      query: `
        {
          characters(page: 1) {
            results {
              name
              status
              species
              gender
              image
            }
          }
        }
      `
    })
  });

  const json = await resposta.json();
  container.innerHTML = "";

  json.data.characters.results.slice(0, 5).forEach(p => {
    const div = document.createElement("div");
    div.classList.add("post");
    div.innerHTML = `
      <h3>${p.name}</h3>
      <img src="${p.image}" alt="${p.name}" width="150" style="border-radius:8px">
      <p><strong>Status:</strong> ${p.status}</p>
      <p><strong>Espécie:</strong> ${p.species}</p>
      <p><strong>Gênero:</strong> ${p.gender}</p>
    `;
    container.appendChild(div);
  });
}

carregarIniciais();
