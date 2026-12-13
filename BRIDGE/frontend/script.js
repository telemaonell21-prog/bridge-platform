// BRIDGE - Social Feed and User Profile

document.addEventListener("DOMContentLoaded", function () {
// BRIDGE SUPABASE CONNECTION

const SUPABASE_URL = "https://uknqtzhlqqdkboojlxjk.supabase.co";

const SUPABASE_KEY = "sb_publishable_cpRTboYZV_Gnpvn8I4wTFQ_SbpVZDd9";

const supabaseClient = window.supabase.createClient(

    SUPABASE_URL,

    SUPABASE_KEY

);
window.supabaseClient = supabaseClient;
console.log("BRIDGE Supabase client:", supabaseClient);

supabaseClient.auth.getSession().then(({ data, error }) => {

    console.log("BRIDGE AUTH TEST:", error ? error.message : "SUCCESS");

});
    // Find the page elements

    const postInput = document.getElementById("post-input");

    const publishButton = document.getElementById("publish-post");

    const cancelButton = document.getElementById("cancel-post");

    const feedMain = document.querySelector(".feed-main");
    const followerCount = document.getElementById("follower-count");

const followingCount = document.getElementById("following-count");
const ceoButton = document.getElementById("ceo-panel-button");

const ceoPanel = document.getElementById("ceo-panel");

const closeCeo = document.getElementById("close-ceo-panel");

if (ceoButton && ceoPanel) {

    ceoButton.addEventListener("click", function () {

        ceoPanel.style.display =

            ceoPanel.style.display === "block" ? "none" : "block";

    });

}
// BRIDGE CEO MANAGEMENT CONTROLS

const manageMembersButton = document.getElementById("manage-members");

const manageRequestsButton = document.getElementById("manage-requests");

if (manageMembersButton) {

    manageMembersButton.addEventListener("click", function () {

        alert("BRIDGE CEO: Member Management selected.");

    });

}

if (manageRequestsButton) {

    manageRequestsButton.addEventListener("click", function () {

        alert("BRIDGE CEO: Bridge Requests selected.");

    });

}
if (closeCeo && ceoPanel) {

    closeCeo.addEventListener("click", function () {

        ceoPanel.style.display = "none";

    });

}

    // Create and display a post

    function createPost(postText) { 

        const post = document.createElement("div");

        post.className = "post-card";

        const heading = document.createElement("h3");

        const postAuthor = localStorage.getItem("bridgeName") || "BRIDGE Member";

heading.textContent = postAuthor;
post.dataset.author = localStorage.getItem("bridgeUsername") || postAuthor;

const blockedMembers = getBridgeBlockedMembers();

if (blockedMembers.includes(post.dataset.author)) {

    return;

}

        const author = document.createElement("small");

author.textContent = "Posted by " +

    (localStorage.getItem("bridgeName") || "BRIDGE Member");

        const message = document.createElement("p");

        message.textContent = postText;

        const time = document.createElement("small");

        time.textContent = "BRIDGE post";

        post.appendChild(heading);

        post.appendChild(author);

        post.appendChild(message);

        post.appendChild(time);

        
// BRIDGE BLOCK MEMBER FEATURE

const blockButton = document.createElement("button");

blockButton.textContent = "Block Member";

blockButton.addEventListener("click", function () {

    const targetUsername = post.dataset.author;

    const currentUsername =

        localStorage.getItem("bridgeUsername") ||

        localStorage.getItem("bridgeName") ||

        "BRIDGE Member";

    if (!targetUsername || targetUsername === currentUsername) {

        alert("You cannot block your own account.");

        return;

    }

    if (getBridgeBlockedMembers().includes(targetUsername)) {

        alert("This member is already blocked.");

        return;

    }

    if (confirm("Are you sure you want to block " + targetUsername + "?")) {

        blockBridgeMember(targetUsername);

        post.remove();

        alert(targetUsername + " has been blocked.");

    }

});

const postAuthorUsername = post.dataset.author;

const loggedInUsername =

    localStorage.getItem("bridgeUsername") ||

    localStorage.getItem("bridgeName") ||

    "BRIDGE Member";

if (postAuthorUsername && postAuthorUsername !== loggedInUsername) {
const postAuthor = post.dataset.author;

const loggedInUsername =

    localStorage.getItem("bridgeUsername") ||

    localStorage.getItem("bridgeName") ||

    "BRIDGE Member";

if (postAuthor && postAuthor !== loggedInUsername) {

    post.appendChild(blockButton);

}

}

// BRIDGE reaction system


const reactionBar = document.createElement("div");

reactionBar.className = "reaction-bar";

const reactions = [

    { name: "Like", emoji: "👍" },

    { name: "Love", emoji: "❤️" },

    { name: "Care", emoji: "🤗" },

    { name: "Unlike", emoji: "👎" },

    { name: "Sad", emoji: "😢" },

    { name: "Angry", emoji: "😡" }

];

let selectedReaction = null;

reactions.forEach(function (reaction) {

    const button = document.createElement("button");

    button.textContent = reaction.emoji + " " + reaction.name;

    button.className = "reaction-button";

    button.addEventListener("click", function () {

        if (selectedReaction === reaction.name) {

            selectedReaction = null;

        } else {

            selectedReaction = reaction.name;

        }

        reactionBar.querySelectorAll("button").forEach(function (btn) {

            btn.classList.remove("active");

        });

        if (selectedReaction) {

    button.classList.add("active");

    if (typeof window.addBridgeNotification === "function") {

        window.addBridgeNotification(

            "You reacted with " + reaction.name + " to a post."

        );

    }

}

    });

    reactionBar.appendChild(button);

});

post.appendChild(reactionBar);

// BRIDGE Comments

const commentSection = document.createElement("div");

commentSection.className = "comment-section";

const commentInput = document.createElement("input");

commentInput.type = "text";

commentInput.placeholder = "Write a comment...";

const commentButton = document.createElement("button");

commentButton.textContent = "Comment";

const commentList = document.createElement("div");

commentList.className = "comment-list";
const commentCount = document.createElement("p");

commentCount.textContent = "Comments: 0";
const commentKey = "bridgeComments_" + postText;
commentButton.addEventListener("click", function () {

    const commentText = commentInput.value.trim();

    if (commentText === "") {

        return;

    }

    const comment = document.createElement("p");

    comment.textContent = commentText;
    
    const deleteButton = document.createElement("button");

deleteButton.textContent = "Delete";

deleteButton.addEventListener("click", function () {

    let comments = JSON.parse(localStorage.getItem(commentKey) || "[]");

    const index = comments.indexOf(commentText);

    if (index !== -1) {

        comments.splice(index, 1);

    }

    localStorage.setItem(commentKey, JSON.stringify(comments));

    comment.remove();

    commentCount.textContent = "Comments: " + commentList.children.length;

});
comment.addEventListener("dblclick", function () {

    const choice = prompt(

        "BRIDGE COMMENT OPTIONS\n\n1. Edit comment\n2. Delete comment\n3. Report comment\n4. Cancel\n\nEnter 1, 2, or 3:"

    );

    if (choice === "1") {

        const updatedText = prompt("Edit your comment:", commentText);

        if (updatedText === null || updatedText.trim() === "") return;

        const newText = updatedText.trim();

        let comments = JSON.parse(localStorage.getItem(commentKey) || "[]");

        const index = comments.indexOf(commentText);

        if (index !== -1) {

            comments[index] = newText;

            localStorage.setItem(commentKey, JSON.stringify(comments));

        }

        comment.firstChild.textContent = newText;

    } else if (choice === "2") {

    deleteButton.click();

} else if (choice === "3") {

    const reason = prompt("Why are you reporting this comment?");

    if (!reason || !reason.trim()) return;

    const reports = JSON.parse(localStorage.getItem("bridgeReports") || "[]");

    reports.push({

        comment: commentText,

        reason: reason.trim(),

        date: new Date().toISOString()

    });

    localStorage.setItem("bridgeReports", JSON.stringify(reports));

    alert("Thank you. Your report has been recorded.");

}

});
comment.appendChild(deleteButton);
    commentList.appendChild(comment);
    commentCount.textContent = "Comments: " + commentList.children.length;
    // Save comments




let savedComments = JSON.parse(

    localStorage.getItem(commentKey) || "[]"

);
const messageToCheck = commentText.toLowerCase();

const riskyPhrases = [

    "send me your password",

    "send me money",

    "verify your account",

    "share your password",

    "click this link",

    "free money",

    "you are stupid",

    "i will hurt you"

];

const containsRiskyContent = riskyPhrases.some(function(phrase) {

    return messageToCheck.includes(phrase);

});

if (containsRiskyContent) {

    const continuePosting = confirm(

        "BRIDGE SAFETY WARNING: This comment may contain scam or harmful content. Do you still want to post it?"

    );

    if (!continuePosting) {

        return;

    }

}
savedComments.push(commentText);

if (typeof window.addBridgeNotification === "function") {

    window.addBridgeNotification(

        "A new comment was added to a post."

    );

}

localStorage.setItem(

    commentKey,

    JSON.stringify(savedComments)

);

    commentInput.value = "";

});

commentSection.appendChild(commentInput);

commentSection.appendChild(commentButton);
// Restore previously saved comments

let savedComments = [];

try {

    const storedComments = localStorage.getItem(commentKey);

    savedComments = storedComments

        ? JSON.parse(storedComments)

        : [];

    if (!Array.isArray(savedComments)) {

        savedComments = [];

    }

} catch (error) {

    console.error("Could not load saved comments:", error);

    savedComments = [];

}

savedComments.forEach(function(savedCommentText) {

    const savedComment = document.createElement("p");

    savedComment.textContent = savedCommentText;

    const deleteButton = document.createElement("button");

    deleteButton.textContent = "Delete";

    deleteButton.addEventListener("click", function() {

        let comments = JSON.parse(localStorage.getItem(commentKey) || "[]");

        const index = comments.indexOf(savedCommentText);

        if (index !== -1) {

            comments.splice(index, 1);

        }

        localStorage.setItem(commentKey, JSON.stringify(comments));

        savedComment.remove();

        commentCount.textContent = "Comments: " + commentList.children.length;

    });
const editButton = document.createElement("button");

editButton.textContent = "Edit";

editButton.addEventListener("click", function () {

    const updatedText = prompt("Edit your comment:", savedCommentText);

    if (updatedText === null || updatedText.trim() === "") {

        return;

    }

    const newText = updatedText.trim();

    let comments = JSON.parse(localStorage.getItem(commentKey) || "[]");

    const index = comments.indexOf(savedCommentText);

    if (index !== -1) {

        comments[index] = newText;

        localStorage.setItem(commentKey, JSON.stringify(comments));

    }

    savedComment.firstChild.textContent = newText;

});

savedComment.addEventListener("dblclick", function (event) {

    const menu = document.createElement("div");

    menu.style.cssText = `

        position: fixed;

        left: ${event.clientX}px;

        top: ${event.clientY}px;

        background: #172033;

        color: white;

        padding: 15px;

        border-radius: 12px;

        border: 1px solid #40516f;

        z-index: 9999;

        display: flex;

        flex-direction: column;

        gap: 10px;

        box-shadow: 0 5px 20px #0008;

    `;

    const title = document.createElement("strong");

    title.textContent = "BRIDGE OPTIONS";

    menu.appendChild(title);

    function addOption(label, action) {

        const button = document.createElement("button");

        button.textContent = label;

        button.style.cssText = `

            padding: 9px 18px;

            border: none;

            border-radius: 7px;

            cursor: pointer;

        `;

        button.addEventListener("click", function () {

            menu.remove();

            action();

        });

        menu.appendChild(button);

    }

    addOption("Edit comment", function () {

        editButton.click();

    });

    addOption("Delete comment", function () {

        deleteButton.click();

    });

    addOption("Cancel", function () {});

    document.body.appendChild(menu);

});

  
commentList.appendChild(savedComment);

});
commentCount.textContent = "Comments: " + commentList.children.length;

commentSection.appendChild(commentCount);

commentSection.appendChild(commentList);

post.appendChild(commentSection);
       
        feedMain.appendChild(post);


    }

    // Restore saved posts

    let savedPosts = [];

    try {

        savedPosts = JSON.parse(localStorage.getItem("bridgePosts") || "[]");

        if (!Array.isArray(savedPosts)) savedPosts = [];

    } catch (error) {

        savedPosts = [];

    }

    if (feedMain) {

        savedPosts.forEach(function (postText) {

            createPost(postText);

        });

    }

    // Publish a new post

    if (publishButton && postInput && feedMain) {

        publishButton.addEventListener("click", function () {

            const postText = postInput.value.trim();

            if (postText === "") {

                alert("Please write something before posting!");

                return;

            }

            createPost(postText);

            savedPosts.push(postText);

            localStorage.setItem("bridgePosts", JSON.stringify(savedPosts));

            postInput.value = "";

        });

    }

    // Clear the message

    if (cancelButton && postInput) {

        cancelButton.addEventListener("click", function () {

            postInput.value = "";

            postInput.focus();

        });

    }

    // Load saved profile details

    const profileName = document.querySelector(".profile-info h2");

    const profileUsername = document.querySelector(".profile-username");

    const profileBio = document.querySelector(".profile-bio");

    const savedName = localStorage.getItem("bridgeName");

    const savedUsername = localStorage.getItem("bridgeUsername");

    const savedBio = localStorage.getItem("bridgeBio");

    if (profileName && savedName) {

        profileName.textContent = savedName;

    }

    if (profileUsername && savedUsername) {

        profileUsername.textContent = "@" + savedUsername.replace(/^@/, "");

    }

    if (profileBio && savedBio) {

        profileBio.textContent = savedBio;

    }

    // Edit profile

    const editButton = document.querySelector(".edit-profile-btn");

    if (editButton) {

        editButton.addEventListener("click", function () {

            const newName = prompt("Enter your display name:");

            if (newName === null) return;

            const newUsername = prompt("Enter your username:");

            if (newUsername === null) return;

            const newBio = prompt("Write your biography:");

            if (newBio === null) return;

            if (newName.trim() === "" || newUsername.trim() === "") {

                alert("Name and username cannot be empty.");

                return;

            }

            if (profileName) profileName.textContent = newName.trim();

            if (profileUsername) {

                profileUsername.textContent =

                    "@" + newUsername.trim().replace(/^@/, "");

            }

            if (profileBio) profileBio.textContent = newBio.trim();

            localStorage.setItem("bridgeName", newName.trim());

            localStorage.setItem("bridgeUsername", newUsername.trim());

            localStorage.setItem("bridgeBio", newBio.trim());

            alert("Your BRIDGE profile has been updated!");

        });

    }

});

// BRIDGE CEO MEMBER MANAGEMENT

function openBridgeMemberManagement() {

    const members = JSON.parse(

        localStorage.getItem("bridgeMembers") || "[]"

    );

    let message = "BRIDGE MEMBER MANAGEMENT\n\n";

    if (members.length === 0) {

        message += "No registered members found yet.";

    } else {

        members.forEach(function(member, index) {

            message += (index + 1) + ". " + member.name + "\n";

        });

    }

    alert(message);

}

// =====================================

// BRIDGE NOTIFICATION CENTER

// =====================================

document.addEventListener("DOMContentLoaded", function () {

    const notificationButton = document.getElementById("notificationButton");

    if (!notificationButton) {

        console.error("BRIDGE: Notifications button not found.");

        return;

    }

    let notifications = [];

    try {

        notifications = JSON.parse(

            localStorage.getItem("bridgeNotifications") || "[]"

        );

        if (!Array.isArray(notifications)) {

            notifications = [];

        }

    } catch (error) {

        notifications = [];

    }

    const panel = document.createElement("div");

    panel.id = "bridgeNotificationPanel";

    panel.style.cssText = `

        display: none;

        position: fixed;

        top: 85px;

        right: 25px;

        width: 320px;

        max-width: calc(100vw - 40px);

        max-height: 420px;

        overflow-y: auto;

        background: #101b32;

        color: white;

        border: 1px solid #526783;

        border-radius: 14px;

        padding: 18px;

        z-index: 9999;

        box-shadow: 0 8px 30px rgba(0,0,0,0.4);

    `;

    panel.innerHTML = `

        <h3 style="margin-top:0;">🔔 Notifications</h3>

        <button id="bridgeMarkRead"

            style="padding:8px 12px; cursor:pointer;">

            Mark all as read

        </button>

        <div id="bridgeNotificationList"></div>

        <button id="bridgeCloseNotifications"

            style="padding:8px 12px; margin-top:12px; cursor:pointer;">

            Close

        </button>

    `;

    document.body.appendChild(panel);

    function displayBridgeNotifications() {

        const list = document.getElementById("bridgeNotificationList");

        list.innerHTML = "";

        if (notifications.length === 0) {

            list.innerHTML = "<p>No notifications yet.</p>";

            return;

        }

        notifications.slice().reverse().forEach(function (item) {

            const entry = document.createElement("p");

            entry.textContent = item.message;

            entry.style.cssText = `

                padding: 12px;

                border-bottom: 1px solid #526783;

                background: ${item.read ? "transparent" : "#233957"};

                border-radius: 8px;

            `;

            list.appendChild(entry);

        });

    }

    notificationButton.addEventListener("click", function () {

        const isOpen = panel.style.display === "block";

        panel.style.display = isOpen ? "none" : "block";

        if (!isOpen) {

            displayBridgeNotifications();

        }

    });

    document.getElementById("bridgeCloseNotifications")

        .addEventListener("click", function () {

            panel.style.display = "none";

        });

    document.getElementById("bridgeMarkRead")

        .addEventListener("click", function () {

            notifications.forEach(function (item) {

                item.read = true;

            });

            localStorage.setItem(

                "bridgeNotifications",

                JSON.stringify(notifications)

            );

            displayBridgeNotifications();

        });

    // Function for other BRIDGE features to create notifications

    window.addBridgeNotification = function (message) {

        notifications.push({

            message: message,

            read: false,

            date: new Date().toISOString()

        });

        localStorage.setItem(

            "bridgeNotifications",

            JSON.stringify(notifications)

        );

        displayBridgeNotifications();

    };

    displayBridgeNotifications();

});
// BRIDGE BLOCKED MEMBERS SYSTEM

function getBridgeBlockedMembers() {

    return JSON.parse(

        localStorage.getItem("bridgeBlockedMembers") || "[]"

    );

}

function blockBridgeMember(username) {

    if (!username) return;

    let blocked = getBridgeBlockedMembers();

    if (blocked.includes(username)) return;

    blocked.push(username);

    localStorage.setItem(

        "bridgeBlockedMembers",

        JSON.stringify(blocked)

    );

}

function unblockBridgeMember(username) {

    let blocked = getBridgeBlockedMembers();

    blocked = blocked.filter(function(member) {

        return member !== username;

    });

    localStorage.setItem(

        "bridgeBlockedMembers",

        JSON.stringify(blocked)

    );

}

// BRIDGE BLOCKED MEMBERS PANEL

const blockedButton = document.createElement("button");

blockedButton.textContent = "🚫 Blocked Members";

blockedButton.style.margin = "10px";

document.body.appendChild(blockedButton);

const blockedPanel = document.createElement("div");

blockedPanel.style.display = "none";

blockedPanel.style.padding = "15px";

blockedPanel.style.margin = "10px";

blockedPanel.style.border = "1px solid #555";

blockedPanel.style.borderRadius = "10px";

document.body.appendChild(blockedPanel);

function displayBlockedMembers() {

    blockedPanel.innerHTML = "<h3>Blocked Members</h3>";

    const members = getBridgeBlockedMembers();

    if (members.length === 0) {

        blockedPanel.innerHTML += "<p>You have not blocked anyone.</p>";

        return;

    }

    members.forEach(function (username) {

        const memberRow = document.createElement("div");

        const name = document.createElement("span");

        name.textContent = username + " ";

        const unblockButton = document.createElement("button");

        unblockButton.textContent = "Unblock";

        unblockButton.addEventListener("click", function () {

            unblockBridgeMember(username);

            displayBlockedMembers();

            alert(username + " has been unblocked.");

        });

        memberRow.appendChild(name);

        memberRow.appendChild(unblockButton);

        blockedPanel.appendChild(memberRow);

    });

}

blockedButton.addEventListener("click", function () {

    const isHidden = blockedPanel.style.display === "none";

    blockedPanel.style.display = isHidden ? "block" : "none";

    if (isHidden) {

        displayBlockedMembers();

    }

});  

// BRIDGE PRIVATE ACCOUNT SYSTEM

const privateAccountToggle = document.getElementById("privateAccount");

if (privateAccountToggle) {

    // Load saved setting

    privateAccountToggle.checked =

        localStorage.getItem("bridgePrivateAccount") === "true";

    // Save whenever changed

    privateAccountToggle.addEventListener("change", function () {

        localStorage.setItem(

            "bridgePrivateAccount",

            this.checked

        );

        alert(

            this.checked

                ? "Your account is now Private 🔒"

                : "Your account is now Public 🌍"

        );

    });

}// BRIDGE SIGN UP FUNCTION

const joinButton = document.getElementById("join-btn");

if (joinButton) {

    joinButton.addEventListener("click", async function () {

        const email = prompt("Enter your email:");

        if (!email) return;

        const password = prompt("Create a password:");

        if (!password) return;

        const { data, error } = await supabaseClient.auth.signUp({

            email: email,

            password: password

        });

        if (error) {

            alert(error.message);

        } else {

            alert("Welcome to BRIDGE! Check your email to confirm your account.");

        }

    });

}

// BRIDGE SIGN IN FUNCTION

const loginButton = document.getElementById("login-btn");

if (loginButton) {

    loginButton.addEventListener("click", async function () {

        const email = prompt("Enter your email:");

        if (!email) return;

        const password = prompt("Enter your password:");

        if (!password) return;

        const { data, error } = await supabaseClient.auth.signInWithPassword({

            email: email,

            password: password

        });

        if (error) {

            alert(error.message);

        } else {

            alert("Successfully signed in to BRIDGE!");

            location.reload();

        }

    });
    // BRIDGE FORGOT PASSWORD SYSTEM

const forgotPasswordButton = document.getElementById("forgot-password-btn");

if (forgotPasswordButton) {

    forgotPasswordButton.addEventListener("click", async function () {

        const email = prompt("Enter your registered email address:");

        if (!email) return;

        const { error } = await supabaseClient.auth.resetPasswordForEmail(

            email.trim(),

            {

                redirectTo: window.location.origin

            }

        );

        if (error) {

            alert(error.message);

        } else {

            alert("Password reset instructions have been sent to your email!");

        }

    });

}

}