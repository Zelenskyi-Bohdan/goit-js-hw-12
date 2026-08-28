'use strict'

import axios from "axios";

export default async function getImagesByQuery(query, page = 1) {
    const response = await axios
        .get('https://pixabay.com/api/', {
        params: {
            key: '57224426-952db717284ab9bb4c1fa857b',
            // твій унікальний ключ доступу до API.
            q: query,
            // слово для пошуку.Те, що буде вводити користувач.
            image_type: 'photo',
            // тип зображення.Потрібні тільки фотографії, тому постав значення photo.
            orientation: 'horizontal',
            // орієнтація фотографії.Постав значення horizontal.
            safesearch: true,
                // фільтр за віком.Постав значення true.
            page: page,
            per_page: 15
        }
    })
        
    return response.data;
}
