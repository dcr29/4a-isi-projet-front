requireLogin();

async function loadUser()
{
    const info = document.getElementById("user-info");

    const response = await fetch("http://localhost:8000/users/me", {
        headers: { "Authorization": "Bearer " + localStorage.getItem("token") }
    });

    if(response.status === 401)
    {
        handleExpiredSession();
        return;
    }
    if(response.status !== 200)
    {
        info.textContent = "Impossible de charger ton compte";
        return;
    }

    const user = await response.json();
    const creationDate = new Date(user.created_at).toLocaleDateString("fr-FR");

    info.textContent = "Connecté en tant que " + user.username + " - compte créé le " + creationDate;
}

loadUser();

const passwordForm = document.getElementById("password-form");

passwordForm.addEventListener("submit", async function(event)
{
    event.preventDefault();

    const message = document.getElementById("password-message");

    const oldPassword = document.getElementById("old-password").value;
    const newPassword = document.getElementById("new-password").value;
    const confirmPassword = document.getElementById("confirm-password").value;

    if(newPassword.length < 8)
    {
        message.textContent = "Le nouveau mot de passe doit faire au moins 8 caractères";
        return;
    }

    if(newPassword !== confirmPassword)
    {
        message.textContent = "Les deux nouveaux mots de passe ne sont pas identiques";
        return;
    }

    const response = await fetch("http://localhost:8000/users/password", {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer " + localStorage.getItem("token")
        },
        body: JSON.stringify({ old_password: oldPassword, new_password: newPassword })
    });

    if(response.status === 204)
    {
        message.textContent = "Mot de passe modifié !";
        passwordForm.reset();
    }
    else if(response.status === 400)
    {
        message.textContent = "Le mot de passe actuel est incorrect";
    }
    else if(response.status === 401)
    {
        handleExpiredSession();
    }
    else
    {
        message.textContent = "Une erreur est survenue";
    }
});