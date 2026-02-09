let elUserList = document.querySelector(".user-list")

fetch("https://jsonplaceholder.typicode.com/users").then(res => res.json()).then(data => {
    renderUserList(data)
    
})
function renderUserList(arr){
    arr.forEach(item => {
        let elItem = document.createElement("li")
        elItem.className = "px-4 flex items-end justify-between"

        elItem.innerHTML = `
            <div class="">
                <div class="w-[43%] flex items-center">
                    <img src="./image/id-icon.svg" alt="id-img" width="500" height="500">
                    <p class="text-[185px] mb-5"> </strong> ${item.id} </p>
                </div>
                <div class="flex items-center gap-3 mt-[15px] ">
                    <button type="button" class="w-[200px] flex items-center gap-4 justify-center gap-1 bg-green-600 text-white text-[20px] p-1 rounded-[15px] border border-transparent hover:opacity-80 duration-400 cursor-pointer">Post<img class="mt-2" src="./image/post-icon.svg" alt="post-icon" width="45" height="45"> </button>
                    <button type="button" class="w-[200px] flex items-center gap-4 justify-center gap-1 bg-green-600 text-white text-[20px] p-1 rounded-[15px] border border-transparent hover:opacity-80 duration-400 cursor-pointer">Comment<img class="mt-2" src="./image/comment-icon.svg" alt="comment-icon" width="45" height="45"> </button>
                </div>
                
            </div>
            <div class="w-[53%]">
                    <p class="text-[33px]"> <strong class="text-gray-600 text-[42px]">name:</strong> ${item.name} </p>
                    <p class="text-[33px]"> <strong class="text-gray-600 text-[42px]">username:</strong> ${item.username} </p>
                    <p class="text-[33px]"> <strong class="text-gray-600 text-[42px]">email:</strong> ${item.email} </p>
                    <p class="text-[33px]"> <strong class="text-gray-600 text-[42px]">street:</strong> ${item.address.street} </p>
                    <p class="text-[33px]"> <strong class="text-gray-600 text-[42px]">phone:</strong>${item.phone} </p>
            </div>
        `

        elUserList.append(elItem)
    });
}


// let elUserPost = document.querySelector(".user-post")

// fetch("https://jsonplaceholder.typicode.com/users").then(res => res.json()).then(data => {
//     renderUserList(data)
    
// })
// function renderUserList(arr){
//     arr.forEach(item => {
//         let elItem = document.createElement("li")
//         elItem.className = "px-4 flex items-end justify-between"

//         elItem.innerHTML = `
//             <div class="">
//                 <div class="w-[43%] flex items-center">
//                     <img src="./image/id-icon.svg" alt="id-img" width="500" height="500">
//                     <p class="text-[185px] mb-5"> </strong> ${item.id} </p>
//                 </div>
//                 <div class="flex items-center gap-3 mt-[15px] ">
//                     <button type="button" class="w-[200px] flex items-center gap-4 justify-center gap-1 bg-green-600 text-white text-[20px] p-1 rounded-[15px] border border-transparent hover:opacity-80 duration-400 cursor-pointer">Post<img class="mt-2" src="./image/post-icon.svg" alt="post-icon" width="45" height="45"> </button>
//                     <button type="button" class="w-[200px] flex items-center gap-4 justify-center gap-1 bg-green-600 text-white text-[20px] p-1 rounded-[15px] border border-transparent hover:opacity-80 duration-400 cursor-pointer">Comment<img class="mt-2" src="./image/comment-icon.svg" alt="comment-icon" width="45" height="45"> </button>
//                 </div>
                
//             </div>
//             <div class="w-[53%]">
//                     <p class="text-[33px]"> <strong class="text-gray-600 text-[42px]">name:</strong> ${item.name} </p>
//                     <p class="text-[33px]"> <strong class="text-gray-600 text-[42px]">username:</strong> ${item.username} </p>
//                     <p class="text-[33px]"> <strong class="text-gray-600 text-[42px]">email:</strong> ${item.email} </p>
//                     <p class="text-[33px]"> <strong class="text-gray-600 text-[42px]">street:</strong> ${item.address.street} </p>
//                     <p class="text-[33px]"> <strong class="text-gray-600 text-[42px]">phone:</strong>${item.phone} </p>
//             </div>
//         `

//         elUserPost.append(elItem)
//     });
// }
