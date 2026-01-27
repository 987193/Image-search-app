const accessKey='69_ArhhMYNBrCruiSF0GXR-EvEaAmme0JJEACPGZcXk';
const searchForm = document.querySelector('form');
const imagesContainer = document.querySelector('.images-container');
const searchInput=document.querySelector('.search-input');
const loadMoreBtn =document.querySelector('.loadMoreBtn')

let page=1;


// Function to fetch images using Unsplashed API

const fetchImages=async (query,pageNo)=>{

    try {
    if(pageNo===1){
    imagesContainer.innerHTML='';
    }
    const url=`https://api.unsplash.com/search/photos?query=${query}&per_page=30&page=${pageNo}&client_id=${accessKey}`;
    const response = await fetch(url);
    const data = await response.json(); 
    // console.log(data);
    if(data.results.length>0){
        data.results.forEach(photo => {
            // creating imageDiv
            const imageElement=document.createElement(`div`);
            imageElement.classList.add('imageDiv');
            imageElement.innerHTML=`<img src="${photo.urls.regular}"/>`;
    
            // creating overlay element
            const overlayElement=document.createElement('div');
            overlayElement.classList.add('overlay');
    
            //creating overlay Text
            const  overlayText=document.createElement('h3');
            overlayText.innerText=`${photo.alt_description}`;
    
            overlayElement.appendChild(overlayText);
            imageElement.appendChild(overlayElement);
            imagesContainer.appendChild(imageElement);
        });
    
        if(data.total_pages===pageNo){
            loadMoreBtn.style.display='none';
        }
        else {
            loadMoreBtn.style.display='block';
        }
    }
    else {
        loadMoreBtn.style.display='none';
        imagesContainer.innerHTML=`<h2>No Image Found</h2>`
    }
    } catch (error) {
        loadMoreBtn.style.display='none';
        imagesContainer.innerHTML=`<h2>Failed to fetch images. Please try again later.</h2>`
    }
    
}

// Adding Event Listner to search form
searchForm.addEventListener('submit',(e)=>{
    e.preventDefault();
    const inputText=searchInput.value.trim();
    if(inputText!==''){
        page=1;
        fetchImages(inputText,page);
    }
    else {
        imagesContainer.innerHTML=`<h2>Please enter a search query.</h2>`;
        loadMoreBtn.style.display='none';
    }
});

// Adding Event Listner to load more button to fetch more images

loadMoreBtn.addEventListener('click',()=>{
    fetchImages(searchInput.value.trim(),++page)
})