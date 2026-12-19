export function getData() {
  const JSON = './src/Data/Data.json'

  return fetch(JSON)
    .then(response => response.json())
    .then(data => {
      return Object.values(data);
    })
    .catch(error => console.error(error));
}