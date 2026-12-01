function formatDate(date)
{
    return new Date(date).toLocaleDateString("fr-FR");
}

async function loadProducts()
{
    const responseCategories = await fetch(API_URL + "/categories");
    const categories = await responseCategories.json();

    const responseProducts = await fetch(API_URL + "/products");
    const products = await responseProducts.json();

    const container = document.getElementById("products");

    for(const category of categories)
    {
        const title = document.createElement("h3");
        title.textContent = category.name;
        container.appendChild(title);

        for(const product of products)
        {
            if(product.category_id === category.id)
            {
                const card = document.createElement("div");
                card.classList.add("card");
                
                card.innerHTML =
                `<h4>${product.name}</h4>
                <p>${product.description}</p>
                <p>${product.price} €</p>
                `;

                const button = document.createElement("button");
                button.textContent = "Ajouter au panier";

                if(!product.is_available || product.stock === 0)
                {
                    card.classList.add("unavailable");
                    button.disabled = true;
                }

                button.addEventListener("click", function()
                {
                    const message = document.getElementById("cart-message");
                    if(localStorage.getItem("token") === null)
                    {
                        message.innerHTML = 'Connecte-toi pour commander : <a href="auth.html">Connexion / Inscription</a>';
                    }
                    else
                    {
                        addProductToCart(product.id);
                        message.textContent = product.name + " a été ajouté au panier";
                    }
                });

                card.appendChild(button);
                container.appendChild(card);
            }
        }
    }
}

async function loadMenus()
{
    const response = await fetch(API_URL + "/menus");
    const menus = await response.json();

    const container = document.getElementById("menus");

    const today = new Date().toISOString().slice(0, 10);

    for(const menu of menus)
    {
        if(menu.end_date !== null && menu.end_date < today)
        {
            continue;
        }
        const card = document.createElement("div");
        card.classList.add("card");

        if(menu.start_date > today)
        {
            card.classList.add("upcoming");
        }

        card.innerHTML =
        `<h3>${menu.name}</h3>
        <p>${menu.description}</p>
        <p>${menu.price} €</p>
        `;

        const composition = document.createElement("ul");
        for(const item of menu.products)
        {
            const line = document.createElement("li");
            line.textContent = item.quantity + " x " + item.name;
            composition.appendChild(line);
        }

        card.appendChild(composition);

        const period = document.createElement("p");

        if(menu.end_date !== null)
        {
            if(menu.start_date === menu.end_date)
            {
                period.textContent = "Uniquement le " + formatDate(menu.start_date);
            }
            else
            {
                period.textContent = "Disponible du " + formatDate(menu.start_date) + " au " + formatDate(menu.end_date);
            }
        }
        else if(menu.start_date > today)
        {
            period.textContent = "À partir du " + formatDate(menu.start_date);
        }

        if(period.textContent !== "")
        {
            card.appendChild(period);
        }

        const button = document.createElement("button");
        button.textContent = "Ajouter au panier";

        if(!menu.is_available || menu.available_stock === 0)
        {
            card.classList.add("unavailable");
            button.disabled = true;
        }

        button.addEventListener("click", function()
        {
            const message = document.getElementById("cart-message");

            if(localStorage.getItem("token") === null)
            {
                message.innerHTML = 'Connecte-toi pour commander : <a href="auth.html">Connexion / Inscription</a>';
            }
            else
            {
                addMenuToCart(menu.id);
                message.textContent = menu.name + " a été ajouté au panier";
            }
        });

        card.appendChild(button);
        container.appendChild(card);
    }
}

loadMenus();
loadProducts();
