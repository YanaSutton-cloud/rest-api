const formTag = document.getElementById("gif-form");
formTag.onsubmit = handleSubmit;

async function handleSubmit(event) {
  event.preventDefault();
  const form = event.target;
  const query = form.elements.categories.value;
  const data = {
    query: query,
    "api-key": "5f71845b4c384bd39d85b1e858bf218a",
  };

  const queryString = new URLSearchParams(data);
  const response = await fetch(
    "https://api.humorapi.com/gif/search" + "?" + queryString,
  );
  console.log(queryString);
  const result = await response.json();
  // const description = result.description;
  // const src = result.url;
  const imageTag = document.getElementById("gif");
  // const outputTag = document.getElementById("description");
  // outputTag.innerText = description;
  imageTag.src = result.images[0].url;
  console.log(result.images[0].url);
}
