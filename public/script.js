let loggedInUserId = null; // ログインしたユーザーID
let authToken = null; // ログイン時に発行されるトークン

// ユーザー登録
function registerUser() {
  const userId = document.getElementById("registerUserId").value;
  const password = document.getElementById("registerPassword").value;

  if (!userId || !password) {
    alert("ユーザーIDとパスワードを入力してください！");
    return;
  }

  fetch("/auth/register", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ userId, password }),
  })
  .then(response => response.json())
  .then(data => {
    alert(data.message);
  })
  .catch(error => {
    console.error("Error:", error);
    alert("登録に失敗しました。");
  });
}

// ログイン
function loginUser() {
  const userId = document.getElementById("loginUserId").value;
  const password = document.getElementById("loginPassword").value;

  if (!userId || !password) {
    alert("ユーザーIDとパスワードを入力してください！");
    return;
  }

  fetch("/auth/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ userId, password }),
  })
  .then(response => response.json())
  .then(data => {
    if (data.message === "ログイン成功") {
      loggedInUserId = userId;
      authToken = data.token;
      alert("ログイン成功！");
      document.getElementById("registerForm").style.display = "none";
      document.getElementById("loginForm").style.display = "none";
      document.getElementById("postForm").style.display = "block";
      fetchPosts();
    } else {
      alert("ログイン失敗");
    }
  })
  .catch(error => {
    console.error("Error:", error);
    alert("ログインに失敗しました。");
  });
}

// 愚痴投稿
function postGuts() {
  const content = document.getElementById("postContent").value;

  if (!content) {
    alert("愚痴内容を入力してください！");
    return;
  }

  fetch("/posts/post", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${authToken}`,
    },
    body: JSON.stringify({ content }),
  })
  .then(response => response.json())
  .then(data => {
    alert(data.message);
    document.getElementById("postContent").value = ''; // 入力欄をクリア
    fetchPosts(); // 投稿した内容を反映
  })
  .catch(error => {
    console.error("Error:", error);
    alert("投稿に失敗しました。");
  });
}

// 投稿一覧を取得
function fetchPosts() {
  fetch("/posts")
    .then(response => response.json())
    .then(data => {
      const postList = document.getElementById("postList");
      postList.innerHTML = '';
      data.forEach(post => {
        const li = document.createElement("li");
        li.textContent = `ID: ${post.userId}, 投稿内容: ${post.content}`;
        postList.appendChild(li);
      });
      document.getElementById("postsList").style.display = "block";
    })
    .catch(error => {
      console.error("Error:", error);
      alert("投稿一覧の取得に失敗しました。");
    });
}




if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("/sw.js")
      .then((registration) => {
        console.log("ServiceWorker registration successful with scope: ", registration.scope);
      })
      .catch((error) => {
        console.log("ServiceWorker registration failed: ", error);
      });
  });
}
