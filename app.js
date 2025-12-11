const firebaseConfig = {
  apiKey: "AIzaSyDagamSPt26aQIqZJBGcJXUsruBH6Z5LqY",
  authDomain: "projeto-login-af2ef.firebaseapp.com",
  projectId: "projeto-login-af2ef",
  storageBucket: "projeto-login-af2ef.firebasestorage.app",
  messagingSenderId: "282105004662",
  appId: "1:282105004662:web:f9c623fda898ed2426d557",
  measurementId: "G-46LBJ6JC2Y"
};

firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();

function limparCampos() {
    document.getElementById('email').value = '';
    document.getElementById('password').value = '';
    document.getElementById('nome').value = '';
    document.getElementById('idade').value = '';
    document.getElementById('cargo').value = '';
}

// Cadastro de usuário
function signup() {
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const nome = document.getElementById('nome').value;
    const idade = document.getElementById('idade').value;
    const cargo = document.getElementById('cargo').value;

    if (!email || !password || !nome) {
        document.getElementById('message').style.color = 'red';
        document.getElementById('message').innerText = 'Email, senha e nome são obrigatórios!';
        return;
    }

    auth.createUserWithEmailAndPassword(email, password)
        .then(userCredential => {
            const uid = userCredential.user.uid;

            fetch('http://localhost:3000/addUser', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ uid, nome, idade, cargo })
            })
            .then(res => res.json())
            .then(data => {
                document.getElementById('message').style.color = 'green';
                document.getElementById('message').innerText = 'Usuário cadastrado com sucesso!';
                limparCampos();
            })
            .catch(err => console.log(err));
        })
        .catch(error => {
            document.getElementById('message').style.color = 'red';
            if(error.code === "auth/email-already-in-use") {
                document.getElementById('message').innerText = 'Este email já está em uso!';
            } else {
                document.getElementById('message').innerText = error.message;
            }
        });
}

function login() {
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    if (!email || !password) {
        document.getElementById('message').style.color = 'red';
        document.getElementById('message').innerText = 'Email e senha são obrigatórios!';
        return;
    }

    auth.signInWithEmailAndPassword(email, password)
        .then(() => {
            // LOGIN BEM-SUCEDIDO, REDIRECIONA DIRETO
            window.location.href = "dashboard.html";
        })
        .catch(error => {
            document.getElementById('message').style.color = 'red';
            document.getElementById('message').innerText = error.message;
        });
}



function logout() {
    auth.signOut()
        .then(() => {
            // Redireciona direto para login
            window.location.href = "index.html";
        })
        .catch(error => {
            alert(error.message);
        });
}


// Detecta usuário logado ao abrir qualquer página
auth.onAuthStateChanged(user => {
    if (user) {
        const uid = user.uid;
        fetch(`http://localhost:3000/getUser/${uid}`)
            .then(res => res.json())
            .then(data => {
                document.getElementById('welcome-name').innerText = data.nome || user.email;
            })
            .catch(err => console.log(err));
    } else {
        // Só redireciona se NÃO estivermos já na página de login
        if (!window.location.pathname.includes("index.html")) {
            window.location.href = "index.html";
        }
    }
});

