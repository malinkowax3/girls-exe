
const website = document.querySelector(".website");

const loginScreen = document.createElement("section");

loginScreen.id = "login-screen";

loginScreen.innerHTML = `
    <div style="
        max-width: 380px;
        margin: 70px auto;
        background: white;
        border: 2px solid #d78ab6;
        box-shadow: 5px 5px 0 #ecc0d9;
    ">

        <div class="panel-title">
            ♡ GIRLS.EXE — LOGOWANIE
        </div>

        <div style="padding: 25px; text-align: center;">

            <h1 style="color: #c52380; font-size: 32px;">
                GIRLS.EXE
            </h1>

           

            <form id="login-form">

                <label for="login-email">
                    Adres e-mail
                </label>

                <input
                    type="email"
                    id="login-email"
                    placeholder="Twój adres e-mail"
                    autocomplete="username"
                    required
                    style="width: 100%; padding: 12px;
                    margin: 8px 0 15px;
                    border: 1px solid #d78ab6;
                    background: #fff5fb;"
                >

                <label for="login-password">
                    Hasło
                </label>

                <input
                    type="password"
                    id="login-password"
                    placeholder="Twoje hasło"
                    autocomplete="current-password"
                    required
                    style="width: 100%; padding: 12px;
                    margin: 8px 0 15px;
                    border: 1px solid #d78ab6;
                    background: #fff5fb;"
                >

                <button
                    type="submit"
                    id="login-button"
                    disabled
                    style="width: 100%; padding: 12px;
                    background: #c52380; color: white;
                    border: none; cursor: pointer;
                    font-weight: bold;"
                >
                    Zaloguj się ♡
                </button>

                <p id="login-message" role="status"
                   style="color: #ad2673;">
                    Łączenie z GIRLS.EXE...
                </p>

            </form>

            <p style="color: #c52380;">★ ★ ★</p>

        </div>
    </div>
`;

website.before(loginScreen);

const loginForm = document.getElementById("login-form");
const loginMessage = document.getElementById("login-message");
const loginButton = document.getElementById("login-button");
const passwordInput = document.getElementById("login-password");

const logoutButton = document.createElement("button");

logoutButton.textContent = "Wyloguj się";
logoutButton.style.cssText = `
    background: white;
    color: #c52380;
    border: 1px solid #d78ab6;
    padding: 8px 15px;
    margin-top: 15px;
    cursor: pointer;
`;

website.querySelector("header").appendChild(logoutButton);

function startAuth() {

    const config = window.GIRLS_CONFIG;

    if (!window.supabase || !config) {
        loginMessage.textContent =
            "Nie udało się połączyć z Supabase.";
        return;
    }

    const client = window.supabase.createClient(
        config.supabaseUrl,
        config.supabaseKey
    );

    window.girlsDb = client;

    client.auth.onAuthStateChange((event, session) => {

        if (session) {
            loginScreen.hidden = true;
            website.hidden = false;
            passwordInput.value = "";
        } else {
            loginScreen.hidden = false;
            website.hidden = true;
        }

        loginButton.disabled = false;
        loginMessage.textContent = "";
    });

    loginForm.addEventListener("submit", async (event) => {

    event.preventDefault();

    loginButton.disabled = true;
    loginMessage.textContent = "Logowanie...";

    try {

        const { error } =
            await client.auth.signInWithPassword({
                email: document
                    .getElementById("login-email")
                    .value.trim(),
                password: passwordInput.value
            });

        if (error) {
            loginMessage.textContent = error.message;
        }

    } catch {
        loginMessage.textContent =
            "Błąd połączenia. Spróbuj ponownie.";
    } finally {
        loginButton.disabled = false;
    }

});

    logoutButton.addEventListener("click", async () => {

        logoutButton.disabled = true;

        try {
            // Wyłącz push na tym urządzeniu przed utratą sesji.
            if (window.GirlsPush?.beforeLogout) {
                try { await window.GirlsPush.beforeLogout(); } catch {}
            }
            const { error } =
                await client.auth.signOut({ scope: "local" });

            if (error) {
                alert("Nie udało się wylogować.");
            }
        } catch {
            alert("Błąd połączenia.");
        } finally {
            window.GirlsPush?.afterLogout?.();
            logoutButton.disabled = false;
        }
    });
}

try {
    startAuth();
} catch {
    loginMessage.textContent =
        "Sprawdź konfigurację połączenia z Supabase.";
}
