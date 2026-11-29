async function loadCart()
{
    const cart = getCart();

    const response = await fetch("http://localhost:8000/products");
    const products = await response.json();

    const container = document.getElementById("cart-items");
    let total = 0;

    for(const item of cart.products)
    {
        for(const product of products)
        {
            if(product.id === item.product_id)
            {
                const line = document.createElement("p");
                line.textContent = product.name + " x " + item.quantity + " - " + (product.price * item.quantity) + " €";
                container.appendChild(line);

                total = total + product.price * item.quantity;
            }
        }
    }

    const responseMenus = await fetch("http://localhost:8000/menus");
    const menus = await responseMenus.json();

    for(const item of cart.menus)
    {
        for(const menu of menus)
        {
            if(menu.id === item.menu_id)
            {
                const line = document.createElement("p");
                line.textContent = menu.name + " x " + item.quantity + " - " + (menu.price * item.quantity) + " €";
                container.appendChild(line);

                total = total + menu.price * item.quantity;
            }
        }
    }

    if(cart.products.length === 0 && cart.menus.length === 0)
    {
        container.textContent = "Ton panier est vide";
    }

    document.getElementById("cart-total").textContent = "Total : " + total + " €";
}

loadCart();

const orderForm = document.getElementById("order-form");

orderForm.addEventListener("submit", async function(event)
{
    event.preventDefault();

    const message = document.getElementById("order-message");
    const cart = getCart();

 
    if(cart.products.length === 0 && cart.menus.length === 0)
    {
        message.textContent = "Ton panier est vide";
        return;
    }

    const pickupDate = document.getElementById("pickup-date").value;

    const response = await fetch("http://localhost:8000/orders", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer " + localStorage.getItem("token")
        },
        body: JSON.stringify({
            pickup_date: pickupDate,
            products: cart.products,
            menus: cart.menus
        })
    });


    if(response.status === 201)
    {
        localStorage.removeItem("cart");
        document.getElementById("cart-items").textContent = "Ton panier est vide";
        document.getElementById("cart-total").textContent = "";
        message.textContent = "Commande validée ! Tu pourras la retirer le " + pickupDate;
    }
    else if(response.status === 400 || response.status === 404)
    {
        const data = await response.json();
        message.textContent = "Commande refusée : " + data.detail;
    }
    else if(response.status === 401)
    {
        message.textContent = "Ta session a expiré, reconnecte-toi";
    }
    else if(response.status === 403)
    {
        message.textContent = "Ton compte a été bloqué";
    }
    else
    {
        message.textContent = "Une erreur est survenue";
    }
});