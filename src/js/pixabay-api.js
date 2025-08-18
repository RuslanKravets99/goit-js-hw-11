import axios from 'axios';

const API_KEY = '51739132-2493f22fabb11ebba5692bb32';
const BASE_URL = 'https://pixabay.com/api/';

export function getImagesByQuery(query) {
  const url = `${BASE_URL}?key=${API_KEY}&q=${encodeURIComponent(query)}&image_type=photo&orientation=horizontal&safesearch=true&per_page=12`;

  return axios.get(url)
    .then(response => response.data)
    .catch(error => {
      console.error('Error fetching images:', error);
      throw error;
    });
}