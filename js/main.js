// 1. createElemWithText
const createElemWithText = (elemType = "p", textContent = "", className) => {
    const element = document.createElement(elemType);
    element.textContent = textContent;
    if (className) {
        element.className = className;
    }
    return element;
};

// 2. createSelectOptions
const createSelectOptions = (users) => {
    if (!users) return undefined;
    
    const options = [];
    users.forEach(user => {
        const option = document.createElement("option");
        option.value = user.id;
        option.textContent = user.name;
        options.push(option);
    });
    return options;
};

// 3. toggleCommentSection
const toggleCommentSection = (postId) => {
    if (!postId) return undefined;
    const section = document.querySelector(`section[data-post-id="${postId}"]`);
    if (section) {
        section.classList.toggle("hide");
    }
    return section;
};

// 4. toggleCommentButton
const toggleCommentButton = (postId) => {
    if (!postId) return undefined;
    const button = document.querySelector(`button[data-post-id="${postId}"]`);
    if (button) {
        button.textContent = button.textContent === "Show Comments" ? "Hide Comments" : "Show Comments";
    }
    return button;
};

// 5. deleteChildElements
const deleteChildElements = (parentElement) => {
    if (!parentElement || typeof parentElement.lastElementChild === 'undefined') return undefined;
    let child = parentElement.lastElementChild;
    while (child) {
        parentElement.removeChild(child);
        child = parentElement.lastElementChild;
    }
    return parentElement;
};

// 6. addButtonListeners
const addButtonListeners = () => {
    const buttons = document.querySelectorAll("main button");
    buttons.forEach(button => {
        const postId = button.dataset.postId;
        if (postId) {
            button.addEventListener("click", function(event) {
                toggleComments(event, postId);
            });
        }
    });
    return buttons;
};

// 7. removeButtonListeners
const removeButtonListeners = () => {
    const buttons = document.querySelectorAll("main button");
    buttons.forEach(button => {
        const postId = button.dataset.id;
        if (postId) {
            button.removeEventListener("click", function(event) {
                toggleComments(event, postId);
            });
        }
    });
    return buttons;
};

// 8. createComments
const createComments = (comments) => {
    if (!comments) return undefined;
    const fragment = document.createDocumentFragment();
    
    comments.forEach(comment => {
        const article = document.createElement("article");
        const h3 = createElemWithText("h3", comment.name);
        const bodyP = createElemWithText("p", comment.body);
        const emailP = createElemWithText("p", `From: ${comment.email}`);
        
        article.appendChild(h3);
        article.appendChild(bodyP);
        article.appendChild(emailP);
        fragment.appendChild(article);
    });
    
    return fragment;
};

// 9. populateSelectMenu
const populateSelectMenu = (users) => {
    if (!users) return undefined;
    const selectMenu = document.getElementById("selectMenu");
    if (!selectMenu) return undefined;
    const options = createSelectOptions(users);
    
    options.forEach(option => {
        selectMenu.appendChild(option);
    });
    
    return selectMenu;
};

// 10. getUsers
const getUsers = async () => {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users");
        const users = await response.json();
        return users;
    } catch (error) {
        console.error("Error fetching users:", error);
    }
};

// 11. getUserPosts
const getUserPosts = async (userId) => {
    if (userId === null || userId === undefined) return undefined;
    try {
        const response = await fetch(`https://jsonplaceholder.typicode.com/posts?userId=${userId}`);
        const posts = await response.json();
        return posts;
    } catch (error) {
        console.error("Error fetching user posts:", error);
    }
};

// 12. getUser
const getUser = async (userId) => {
    if (userId === null || userId === undefined) return undefined;
    try {
        const response = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`);
        const user = await response.json();
        return user;
    } catch (error) {
        console.error("Error fetching user:", error);
    }
};

// 13. getPostComments
const getPostComments = async (postId) => {
    if (postId === null || postId === undefined) return undefined;
    try {
        const response = await fetch(`https://jsonplaceholder.typicode.com/comments?postId=${postId}`);
        const comments = await response.json();
        return comments;
    } catch (error) {
        console.error("Error fetching post comments:", error);
    }
};

// 14. displayComments
const displayComments = async (postId) => {
    if (postId === null || postId === undefined) return undefined;
    const section = document.createElement("section");
    section.dataset.postId = postId;
    section.classList.add("comments", "hide");
    
    const comments = await getPostComments(postId);
    const fragment = createComments(comments);
    section.appendChild(fragment);
    
    return section;
};

// 15. createPosts
const createPosts = async (posts) => {
    if (!posts) return undefined;
    const fragment = document.createDocumentFragment();
    
    for (const post of posts) {
        const article = document.createElement("article");
        const h2 = createElemWithText("h2", post.title);
        const bodyP = createElemWithText("p", post.body);
        const postIdP = createElemWithText("p", `Post ID: ${post.id}`);
        
        const author = await getUser(post.userId);
        const authorP = createElemWithText("p", `Author: ${author.name} with ${author.company.name}`);
        const catchPhraseP = createElemWithText("p", author.company.catchPhrase);
        
        const button = createElemWithText("button", "Show Comments");
        button.dataset.postId = post.id;
        
        const section = await displayComments(post.id);
        
        article.appendChild(h2);
        article.appendChild(bodyP);
        article.appendChild(postIdP);
        article.appendChild(authorP);
        article.appendChild(catchPhraseP);
        article.appendChild(button);
        article.appendChild(section);
        
        fragment.appendChild(article);
    }
    
    return fragment;
};

// 16. displayPosts
const displayPosts = async (posts) => {
    const main = document.querySelector("main");
    const element = posts ? await createPosts(posts) : createElemWithText("p", "Select an Employee to display their posts.", "default-text");
    main.appendChild(element);
    return element;
};

// 17. toggleComments
const toggleComments = (event, postId) => {
    if (!event || !postId) return undefined;
    event.target.listener = true;
    const section = toggleCommentSection(postId);
    const button = toggleCommentButton(postId);
    return [section, button];
};

// 18. refreshPosts
const refreshPosts = async (posts) => {
    if (posts === null || posts === undefined) return undefined;
    const removeButtons = removeButtonListeners();
    const main = deleteChildElements(document.querySelector("main"));
    const fragment = await displayPosts(posts);
    const addButtons = addButtonListeners();
    return [removeButtons, main, fragment, addButtons];
};

// 19. selectMenuChangeEventHandler
const selectMenuChangeEventHandler = async (event) => {
    if (!event || !event.target || typeof event.target.value === "undefined") return undefined;

    const selectMenu = document.getElementById("selectMenu");
    selectMenu.disabled = true;

    const userId = parseInt(event.target.value) || 1;
    let posts = await getUserPosts(userId);
    if (!Array.isArray(posts)) posts = [];

    let refreshPostsArray = await refreshPosts(posts);
    if (!Array.isArray(refreshPostsArray)) refreshPostsArray = [];

    selectMenu.disabled = false;

    return [userId, posts, refreshPostsArray];
};

// 20. initPage
const initPage = async () => {
    const users = await getUsers();
    const select = populateSelectMenu(users);
    return [users, select];
};

// 21. initApp
const initApp = () => {
    initPage();
    const selectMenu = document.getElementById("selectMenu");
    selectMenu.addEventListener("change", selectMenuChangeEventHandler);
};

// Event listener for DOMContentLoaded
document.addEventListener("DOMContentLoaded", initApp);
