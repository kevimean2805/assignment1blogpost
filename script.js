let blogpost = [
    {id: 1,
        title: "Welcome to My Blog",
        content: "This is my first blog post. I'm excited to share my thoughts and experiences with you all!"
    },
    {id: 2,
        title: "Learning JavaScript",
        content: "JavaScript is a powerful programming language that enables interactive web development. Today I learned about event listeners and DOM manipulation."
    },
    {
        id: 3,
        title: "Web Development Tips",
        content: "Always write clean and maintainable code. Use meaningful variable names and comment your code when necessary."
    }
];
window.onload=()=> {
    const postsContainer=document.getElementById("posts-container");
    const addPostBtn=document.getElementById("add-post-btn");
    const renderPosts=()=>{
        postsContainer.innerHTML="";
        blogpost.forEach((post)=>{
            const postCard=document.createElement("div");
            postCard.innerHTML = `
                <div class="post-header">
                    <h2 class="post-title">${post.title}</h2>
                    <button class="edit-title-btn">Edit Title</button>
                </div>
                <p class="post-content">${post.content}</p>
                <div class="post-actions">
                    <button class="edit-content-btn">Edit Content</button>
                    <button class="delete-btn">Delete Post</button>
                </div>
            `;
            postCard.querySelector(".delete-btn").addEventListener("click",()=>{
                blogpost=blogpost.filter(p=>p.id!==post.id);
                
            });
            postCard.querySelector(".edit-title-btn").addEventListener("click",()=>{
                const heading=postCard.querySelector(".post-title");
                const title=post.title;
                const input = heading.querySelector("input");
                heading.innerHTML=`<input type="text" class="edit-input title-input" value="${title}">`;
                input.focus();
                const saveTitle = () => {
                    if (input.value.trim() !== "") {
                        post.title = input.value.trim();
                    }
                    renderPosts();
                };
                input.addEventListener("blur", saveTitle);
                input.addEventListener("keydown", (e) => {
                    if (e.key === "Enter") saveTitle();
                });
            });      
            postCard.querySelector(".edit-content-btn").addEventListener("click", () => {
                const contentParagraph = postCard.querySelector(".post-content");
                const currentContent = post.content;
                contentParagraph.innerHTML = `<textarea class="edit-input content-input">${currentContent}</textarea>`;
                const textarea = contentParagraph.querySelector("textarea");
                textarea.focus();
                const saveContent = () => {
                    if (textarea.value.trim() !== "") {
                        post.content = textarea.value.trim();
                    }
                    renderPosts();
                };
                textarea.addEventListener("blur", saveContent);
            });
            postsContainer.appendChild(postCard);
        });
    };  
    addPostBtn.addEventListener("click", () => {
        const title = prompt("Enter blog post title:");
        if (!title) return;
        const content = prompt("Enter blog post content:");
        if (!content) return;
        blogpost.push({
            id: blogpost.length > 0 ? blogpost[blogpost.length - 1].id + 1 : 1,
            title: title.trim(),
            content: content.trim()
        });
        renderPosts();
    });
    renderPosts();
};