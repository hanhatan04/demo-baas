// app.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getFirestore, collection, addDoc, onSnapshot, query, orderBy } 
       from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

import { firebaseConfig } from "./firebaseConfig.js";

// Khởi tạo Firebase BaaS [cite: 748, 752]
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const colRef = collection(db, "todos");

// Lắng nghe dữ liệu Real-time [cite: 491, 871]
const q = query(colRef, orderBy("createdAt", "desc"));
onSnapshot(q, (snapshot) => {
    const taskList = document.getElementById("taskList");
    taskList.innerHTML = "";
    snapshot.docs.forEach(doc => {
        const li = document.createElement("li");
        li.textContent = doc.data().name;
        taskList.appendChild(li);
    });
});

// Hàm thêm Task mới vào Firestore [cite: 772, 774]
document.getElementById("addBtn").addEventListener("click", async () => {
    const taskInput = document.getElementById("taskInput");
    const name = taskInput.value;
    if (name) {
        try {
            await addDoc(colRef, {
                name: name,
                createdAt: new Date()
            });
            taskInput.value = ""; 
            console.log("Thêm thành công!");
        } catch (error) {
            console.error("Lỗi BaaS:", error);
            alert("Lỗi! Kiểm tra Firestore Rules (Test Mode) và Authorized Domains.");
        }
    }
});