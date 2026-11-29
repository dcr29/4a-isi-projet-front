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