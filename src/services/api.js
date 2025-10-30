import axios from 'axios';

const BASE_URL = 'https://openlibrary.org';
const SEARCH_ENDPOINT = '/search.json';
const TIMEOUT = 10000;

/**
 * Search books using the Open Library API
 * @param {string} query - Search query
 * @param {string} type - Search type (title, author, subject)
 * @param {object} filters - Additional filters
 * @param {number} page - Page number for pagination
 */
export const searchBooks = async (query, type = 'title', filters = {}, page = 1) => {
  try {
    // Build search parameters based on type
    let searchParams = {
      limit: 100,
      page: page,
      fields: 'key,title,author_name,cover_i,first_publish_year,publisher,isbn,language,ebook_access,number_of_pages_median,subject,edition_count'
    };

    // Handle different search types
    switch (type) {
      case 'title':
        searchParams.title = query;
        break;
      case 'author':
        searchParams.author = query;
        break;
      case 'subject':
        searchParams.subject = query;
        break;
      default:
        searchParams.q = query;
    }

    // Apply filters
    if (filters.yearFrom || filters.yearTo) {
      const yearQuery = [];
      if (filters.yearFrom) yearQuery.push(`[${filters.yearFrom} TO *]`);
      if (filters.yearTo) yearQuery.push(`[* TO ${filters.yearTo}]`);
      if (yearQuery.length > 0) {
        searchParams.publish_year = yearQuery.join(' AND ');
      }
    }

    if (filters.language) {
      searchParams.language = filters.language;
    }

    if (filters.hasEbook) {
      searchParams.has_fulltext = true;
    }

    const response = await axios.get(`${BASE_URL}${SEARCH_ENDPOINT}`, {
      params: searchParams,
      timeout: TIMEOUT
    });

    return response.data;
  } catch (error) {
    console.error('API Error:', error);
    throw new Error('Failed to fetch books from Open Library');
  }
};

/**
 * Get books by specific subject
 */
export const getBooksBySubject = async (subject, page = 1) => {
  try {
    const response = await axios.get(`${BASE_URL}/subjects/${subject}.json`, {
      params: {
        limit: 100,
        offset: (page - 1) * 100
      },
      timeout: TIMEOUT
    });

    return response.data;
  } catch (error) {
    console.error('Subject API Error:', error);
    throw error;
  }
};
