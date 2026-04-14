let elUserList = document.querySelector(".user-list")

fetch("https://jsonplaceholder.typicode.com/users").then(res => {
    if(!res.ok) throw new Error("Request failed: " + res.status) 
        return res.json()
}).then(data => {
    renderUserList(data)
}).catch(error => {
    console.error('Error fetching users:', error);
    elUserList.innerHTML = `
        <li class="text-center p-4 font-bold text-[35px] text-red-600 mt-5">
            <p>Failed to load users. Please try again later.</p>
        </li>
    `;
})
function renderUserList(arr){
    arr.forEach(item => {
        let elItem = document.createElement("li")
        elItem.className = "px-4 flex fade-in items-center justify-between"
        
        elItem.innerHTML = `
            <div class="">
                <div class="w-[43%] flex items-center">
                    <img src="./image/id-icon.svg" alt="id-img" width="500" height="500">
                    <p class="text-[185px] mb-5"> ${item.id} </p>
                </div>
                <div class="flex items-center gap-3">
                    <button onclick="handleSendPost(${item.id})" type="button" class="w-[200px] flex items-center gap-4 justify-center gap-1 bg-green-600 text-white text-[20px] p-1 rounded-[15px] border border-transparent hover:opacity-80 duration-400 cursor-pointer"> Post <img class="mt-2" src="./image/post-icon.svg" alt="post-icon" width="45" height="45"></button>
                    <button onclick="handleSendAlbum(${item.id})" type="button" class="w-[200px] flex items-center gap-4 justify-center gap-1 bg-green-600 text-white text-[20px] p-1 rounded-[15px] border border-transparent hover:opacity-80 duration-400 cursor-pointer"> Album <img class="mt-2" src="./image/album-icon.svg" alt="comment-icon" width="45" height="45"></button>
                </div>
                
            </div>
            <div class="w-[53%]">
                <p class="text-[28px]"> <strong class="text-gray-600 text-[33px]">name:</strong> ${item.name} </p>
                <p class="text-[28px]"> <strong class="text-gray-600 text-[33px]">username:</strong> ${item.username} </p>
                <p class="text-[28px]"> <strong class="text-gray-600 text-[33px]">email:</strong> ${item.email} </p>
                <p class="text-[28px]"> <strong class="text-gray-600 text-[33px]">street:</strong> ${item.address.street} </p>
                <p class="text-[28px]"> <strong class="text-gray-600 text-[33px]">phone:</strong>${item.phone} </p>
            </div>
        `
        elUserList.append(elItem)
    });
}
// UserList end


let elUserPost = document.querySelector(".user-post")
let elSelectItemPost = document.querySelector(".select-item-post")
function handleSendPost(id){
    elSelectItemPost.classList.add("hidden")
    elUserPost.innerHTML =  `
        <li class="w-[200px] h-[200px] mx-auto mt-10">
            <img class="mx-auto" src="./image/loading.gif" alt="loading" width="180" height="180">
        </li>
    `
    fetch(`https://jsonplaceholder.typicode.com/posts?userId=${id}`).then(res => {
        if(!res.ok) throw new Error("Request failed: " + res.status)
            return res.json()
    }).then(data => {
        renderUserPost(data)
    }).catch(error => {
        console.error('Error fetching posts:', error);
        elUserPost.innerHTML = `
        <li class="text-center p-4 font-bold text-[35px] text-red-600 mt-5">
            <p>Failed to load posts. Please try again later.</p>
        </li>
    `;
    })
}
function renderUserPost(arr){
    elUserPost.innerHTML = ""
    arr.forEach(item => {
        let elItem = document.createElement("li")
        elItem.className = "px-4 mt-3 fade-in"
        
        elItem.innerHTML = `
            <div class="mx-3 p-3 bg-white shadow-lg border rounded-[20px]">
                <div class="w-full rounded-lg overflow-hidden mb-2">
                    <p class="text-[20px] bg-slate-300 px-2"> <strong class="text-gray-600 text-[25px] inline">UserId:</strong> ${item.userId} </p>
                    <p class="text-[20px] px-2"> <strong class="text-gray-600 text-[25px] inline">Id:</strong> ${item.id} </p>
                    <p class="text-[20px] bg-slate-300 px-2 line-clamp-1"> <strong class="text-gray-600 text-[25px] inline">Title:</strong> ${item.title} </p>
                    <p class="text-[20px] px-2 line-clamp-3"> <strong class="text-gray-600 text-[25px]  inline">Body:</strong> ${item.body} </p>
                </div>
                <button onclick="handleSendComment(${item.id})" type="button" class="w-[40%] flex items-center gap-4 justify-center gap-1 bg-green-600 text-white text-[18px] p-1 rounded-[15px] border border-transparent hover:opacity-80 duration-400 cursor-pointer"> Comment <img class="" src="./image/comment-icon.svg" alt="comment-icon" width="25" height="25"></button>
                
            </div>
        `
        elUserPost.append(elItem)
    });
}
// UserPost end 


let elSelectItemAlbum = document.querySelector(".select-item-album")
let elUserAlbum = document.querySelector(".user-album")
function handleSendAlbum(id){
    elSelectItemAlbum.classList.add("hidden")
    elUserAlbum.innerHTML =  `
        <li class="w-[200px] h-[200px] mx-auto mt-10">
            <img class="mx-auto" src="./image/loading.gif" alt="loading" width="180" height="180">
        </li>
    `
    fetch(`https://jsonplaceholder.typicode.com/albums?userId=${id}`).then(res => {
        if(!res.ok) throw new Error("Request failed: " + res.status)
            return res.json()
    }).then(data => {
        renderUserAlbum(data)
    }).catch(error => {
        console.error('Error fetching albums:', error);
        elUserAlbum.innerHTML = `
        <li class="text-center p-4 font-bold text-[35px] text-red-600 mt-5">
            <p>Failed to load albums. Please try again later.</p>
        </li>
    `;
    })
}
function renderUserAlbum(arr){
    elUserAlbum.innerHTML = ""
    arr.forEach(item => {
        let elItem = document.createElement("li")
        elItem.className = "px-4 mt-3 fade-in"
        
        elItem.innerHTML = `
            <div class="mx-3 p-3 bg-white shadow-lg border rounded-[20px]">
                <div class="w-full rounded-lg overflow-hidden mb-2">
                    <p class="text-[20px] bg-slate-300 px-2"> <strong class="text-gray-600 text-[25px] inline">UserId:</strong> ${item.userId} </p>
                    <p class="text-[20px] px-2"> <strong class="text-gray-600 text-[25px] inline">Id:</strong> ${item.id} </p>
                    <p class="text-[20px] bg-slate-300 px-2 line-clamp-1"> <strong class="text-gray-600 text-[25px] inline">Title:</strong> ${item.title} </p>
                </div>
                <button onclick="handleSendPhotos(${item.id})" type="button" class="w-[40%] flex items-center gap-4 justify-center gap-1 bg-green-600 text-white text-[18px] p-1 rounded-[15px] border border-transparent hover:opacity-80 duration-400 cursor-pointer"> Photos <img class="" src="./image/photos-icon.svg" alt="photos-icon" width="25" height="25"></button>
            </div>
        `
        
        elUserAlbum.append(elItem)
    });
}
// UserAlbum end 


let elSelectItemComment = document.querySelector(".select-item-comment")
let elUserComment = document.querySelector(".user-comment")
function handleSendComment(id){
    elSelectItemComment.classList.add("hidden")
    elUserComment.innerHTML =   `
        <li class="w-[200px] h-[200px] mx-auto mt-10">
            <img class="mx-auto" src="./image/loading.gif" alt="loading" width="180" height="180">
        </li>
    `
    fetch(`https://jsonplaceholder.typicode.com/comments?postId=${id}`).then(res => {
        if(!res.ok) throw new Error("Request failed: " + res.status)
            return res.json()
    }).then(data => {
        renderUserComment(data)
    }).catch(error => {
        console.error('Error fetching comments:', error);
        elUserComment.innerHTML = `
        <li class="text-center p-4 font-bold text-[35px] text-red-600 mt-5">
            <p>Failed to load comments. Please try again later.</p>
        </li>
    `;
    })
}
function renderUserComment(arr){
    elUserComment.innerHTML = ""
    arr.forEach(item => {
        let elItem = document.createElement("li")
        elItem.className = "px-4 mt-3 fade-in"
        
        elItem.innerHTML = `
            <div class="mx-3 p-3 bg-white shadow-lg border rounded-[20px]">
                <div class="w-full rounded-lg overflow-hidden">
                    <p class="text-[20px] bg-slate-300 px-2"> <strong class="text-gray-600 text-[25px] inline">PostId:</strong> ${item.postId} </p>
                    <p class="text-[20px] px-2"> <strong class="text-gray-600 text-[25px] inline">Id:</strong> ${item.id} </p>
                    <p class="text-[20px] bg-slate-300 px-2 line-clamp-1"> <strong class="text-gray-600 text-[25px] inline">Name:</strong> ${item.name} </p>
                    <p class="text-[20px] px-2 line-clamp-1"> <strong class="text-gray-600 text-[25px] inline">Email:</strong> ${item.email} </p>
                    <p class="text-[20px] bg-slate-300 px-2 line-clamp-3"> <strong class="text-gray-600 text-[25px]  inline">Body:</strong> ${item.body} </p>
                </div>
                
            </div>
        `
        elUserComment.append(elItem)
    });
}
// UserComment end 


let elSelectItemPhotos = document.querySelector(".select-item-photos")
let elUserPhotos = document.querySelector(".user-photos")
function handleSendPhotos(id){
    elSelectItemPhotos.classList.add("hidden")
    elUserPhotos.innerHTML =   `
        <li class="w-[200px] h-[200px] mx-auto mt-10">
            <img class="mx-auto" src="./image/loading.gif" alt="loading" width="180" height="180">
        </li>
    `
    fetch(`https://jsonplaceholder.typicode.com/photos?albumId=${id}`).then(res => {
        if(!res.ok) throw new Error("Request failed: " + res.status)
            return res.json()
    }).then(data => {
        renderUserPhotos(data)
    }).catch(error => {
        console.error('Error fetching photos:', error);
        elUserPhotos.innerHTML = `
        <li class="text-center p-4 font-bold text-[35px] text-red-600 mt-5">
            <p>Failed to load photos. Please try again later.</p>
        </li>
    `;
    })
}
function renderUserPhotos(arr){
    elUserPhotos.innerHTML = ""
    arr.forEach(item => {
        let elItem = document.createElement("li")
        elItem.className = "px-4 mt-3 fade-in"
        
        elItem.innerHTML = `
            <div class="mx-3 p-3 bg-white shadow-lg border rounded-[20px]">
                <div class="w-full rounded-lg overflow-hidden">
                    <p class="text-[20px] bg-slate-300 px-2"> <strong class="text-gray-600 text-[25px] inline">AlbumId:</strong> ${item.albumId} </p>

                    <p class="text-[20px] px-2"> <strong class="text-gray-600 text-[25px] inline">Id:</strong> ${item.id} </p>
                    <p class="text-[20px] bg-slate-300 px-2 line-clamp-1"> <strong class="text-gray-600 text-[25px] inline">Title:</strong> ${item.title} </p>
                    <p class="text-[20px] px-2 line-clamp-1"> <strong class="text-gray-600 text-[25px] inline">Url:</strong> ${item.url} </p>
                    
                    <p class="text-[20px] bg-slate-300 px-2 line-clamp-3"> <strong class="text-gray-600 text-[25px] inline">Thumbnail:</strong> ${item.thumbnailUrl} </p>
                    
                </div>
                
            </div>
        `
        elUserPhotos.append(elItem)
    });
}
// UserComment end 