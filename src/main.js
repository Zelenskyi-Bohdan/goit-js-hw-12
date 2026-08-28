'use strict'

import iziToast from "izitoast";
import "izitoast/dist/css/iziToast.min.css";

import getImagesByQuery from './js/pixabay-api.js';

import {
    createGallery, clearGallery, showLoader, hideLoader, loadButton, showLoadMoreButton, hideLoadMoreButton
} from './js/render-functions.js';

// Code

const form = document.querySelector('.form');

form.addEventListener('submit', searchImages);
loadButton.addEventListener('click', loadNextPage);

let currentQuery = '';
let currentPage = 1;

async function searchImages(evt) {
    evt.preventDefault();

    const query = evt.target.elements.search.value.trim();

    currentPage = 1;
    currentQuery = query;

    if (!query) {
        iziToast.show({
            message: 'Please enter a search query!',
            backgroundColor: 'red',
            messageColor: 'white',
            progressBarColor: 'white',
            position: 'topRight',
            timeout: 8000,
            closeOnClick: true
        });
        
        return;
    }

    clearGallery();
    hideLoadMoreButton();
    showLoader();

    try {
        const data = await getImagesByQuery(query, currentPage);
        
        if (data.hits.length === 0) {
            iziToast.show({
                message: 'Sorry, there are no images matching your search query. Please try again!',
                backgroundColor: 'red',
                messageColor: 'white',
                progressBarColor: 'white',
                position: 'topRight',
                timeout: 8000,
                closeOnClick: true
            });

            return;
        }

        createGallery(data.hits);

        let pagesTotal = Math.ceil(data.totalHits / 15);
        if (currentPage < pagesTotal) {
        showLoadMoreButton();
        } else {
             iziToast.show({
                message: "We're sorry, but you've reached the end of search results.",
                backgroundColor: 'blue',
                messageColor: 'white',
                progressBarColor: 'white',
                position: 'topRight',
                timeout: 8000,
                closeOnClick: true
            });
        }

        console.log(data);
        
        form.reset();
    } catch (error) {
        iziToast.error({
            message: error.message,
            backgroundColor: 'red',
            messageColor: 'white',
            progressBarColor: 'white',
            position: 'topRight',
            timeout: 8000,
            closeOnClick: true
        });
    } finally {
        hideLoader();
    }
}

// Load next page

async function loadNextPage() {
    showLoader();

    try {
        hideLoadMoreButton();

        currentPage += 1;

        const data = await getImagesByQuery(currentQuery, currentPage);

        createGallery(data.hits);

        let pagesTotal = Math.ceil(data.totalHits / 15);
        if (currentPage < pagesTotal) {
            showLoadMoreButton();

            
        } else {
            hideLoadMoreButton();

            iziToast.show({
                message: "We're sorry, but you've reached the end of search results.",
                backgroundColor: 'blue',
                messageColor: 'white',
                progressBarColor: 'white',
                position: 'topRight',
                timeout: 8000,
                closeOnClick: true
            });
        }
    } catch (error) {
        iziToast.error({
            message: error.message,
            backgroundColor: 'red',
            messageColor: 'white',
            progressBarColor: 'white',
            position: 'topRight',
            timeout: 8000,
            closeOnClick: true
        });
    } finally {
        hideLoader();

        const { height } = document
        .querySelector('.gallery-item')
        .getBoundingClientRect();

        window.scrollBy({
        top: height * 2,
        behavior: 'smooth',
        });
    }
    
}
