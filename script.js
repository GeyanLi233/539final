const books = [
    {
      id: 1,
      title: "The Other Wind",
      author: "Ursula Le Guin",
      year: 2023,
      color: "#8B5A2B",
      width: 50,
      note: "One of the most charming fantasy book I had ever read. I loved the chapter 'Dragonfly' especially. It's a story of how a woman finds her true name."
    },
    {
      id: 2,
      title: "To the Light House",
      author: "Virginia Woolf",
      year: 2024,
      color: "#5B6C8F",
      width: 44,
      note: "A book that always gives me a strange power when I feel depressed."
    },
    {
      id: 3,
      title: "The Simarillion",
      author: "J.R.R. Tolkien",
      year: 2022,
      color: "#4A5568",
      width: 42,
      note: "A tale of the damaged world and the hope that lingers. It is the book that shaped my view toward my life."
    },
    {
        id: 4,
        title: "Fire From Heaven",
        author: "Mary Renault",
        year: 2022,
        color: "#4A5568",
        width: 42,
        note: "Fire From Heaven is definitely not the most accurate history fiction on Alexander III of Macedon. But it is extremely charming and cruel that makes me read it over and over."
    },
    {
        id: 5,
        title: "Memoirs of Hadrian",
        author: "Marguerite Yourcenar",
        year: 2022,
        color: "#4A5568",
        width: 42,
        note: "I actually never finished reading this book. I enjoyed starting from the middle and read several chapters."
    },
    {
        id: 6,
        title: "The Stree Of Crocodiles",
        author: "Bruno Schulz",
        year: 2022,
        color: "#4A5568",
        width: 42,
        note: "Reading this book is like day dreaming."
    },
    {
        id: 7,
        title: "A Song Of Ice and Fire",
        author: "George R.R. Martin",
        year: 2022,
        color: "#4A5568",
        width: 42,
        note: "I would literally do anything if Martin releases the 6th book. (No, he just wouldn't)"
    },
    {
        id: 8,
        title: "Jin Ping Mei (金瓶梅)",
        author: "Lan Ling Xiao Xiao Sheng (兰陵笑笑生)",
        year: 2022,
        color: "#4A5568",
        width: 42,
        note: "Another book that I never finished reading from the beginning to the end. It is an extraordinarily cruel story of death and desires."
    },
    {
        id: 9,
        title: "Colours in the Steel",
        author: "Tom Holt",
        year: 2022,
        color: "#4A5568",
        width: 42,
        note: "A book full of technical details."
    },
    {
        id: 10,
        title: "Unfinished Tales",
        author: "J.R.R. Tolkien",
        year: 2022,
        color: "#4A5568",
        width: 42,
        note: "I add this book into my favorite list because the chapter named Aldarion and Erendis: The Mariner's Wife is just imcomparable. It is more like a family drama in a fantasy book. But I really loved how Tolkien depict the major characters (of how they fell in love while hating each other) and the universal dilemma of women in their family life as wife and daughter."
    }
  ];
  
  
  const bookshelf = document.getElementById("bookshelf");
  const detailPanel = document.getElementById("book-detail");
  

function showBookDetail(book) {
    // 构造带有退出键的内容
    detailPanel.innerHTML = `
      <span class="close-btn" onclick="closeDetail()">&times;</span>
      <h2>${book.title}</h2>
      <hr>
      <p><strong>Author:</strong> ${book.author}</p>
      <p><strong>Year Read:</strong> ${book.year}</p>
      <div class="note-content">
        <strong>Notes:</strong>
        <p>${book.note}</p>
      </div>
    `;
    
    // 显示浮窗
    detailPanel.classList.add("active");
}

// 新增关闭浮窗的函数
function closeDetail() {
    detailPanel.classList.remove("active");
    // 同时移除书本的选中高亮状态
    const allBooks = document.querySelectorAll(".book");
    allBooks.forEach(b => b.classList.remove("active"));
}

// 点击背景（非浮窗区域）也可以关闭
window.addEventListener('click', (e) => {
    if (e.target === document.body) {
        closeDetail();
    }
});
  
  function renderBooks() {
    // 先清空，避免重复渲染
    bookshelf.innerHTML = "";
  
    books.forEach((book) => {
      // 创建每一本书
      const bookEl = document.createElement("div");
  
      // 添加 class（给 CSS 用）
      bookEl.classList.add("book");
  
      // 设置书名
      bookEl.textContent = book.title;
  
      // 设置颜色
      bookEl.style.backgroundColor = book.color;
  
      // 设置宽度（让每本书不一样）
      bookEl.style.width = `${book.width}px`;
  
      // 点击事件：显示详情 + 激活状态
      bookEl.addEventListener("click", () => {
        showBookDetail(book);
        setActiveBook(bookEl);
      });
  
      // 放进书架
      bookshelf.appendChild(bookEl);
    });
  }
  
  
  
  function setActiveBook(currentBookEl) {
    // 移除所有书的 active 状态
    const allBooks = document.querySelectorAll(".book");
  
    allBooks.forEach((book) => {
      book.classList.remove("active");
    });
  
    // 给当前点击的书添加 active
    currentBookEl.classList.add("active");
  }
  
  
  // ==========================
  // 6. 页面加载完成后执行
  // ==========================
  
  renderBooks();