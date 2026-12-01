// Lire le panier rangé dans le navigateur
function getCart()
{
    const cartText = localStorage.getItem("cart");

    if(cartText === null)
    {
        return { products: [], menus: [] };
    }

    return JSON.parse(cartText);
}

// Ranger le panier dans le navigateur
function saveCart(cart)
{
    localStorage.setItem("cart", JSON.stringify(cart));
}

// Ajouter un produit au panier
function addProductToCart(productId)
{
    const cart = getCart();

    for(const item of cart.products)
    {
        if(item.product_id === productId)
        {
            item.quantity = item.quantity + 1;
            saveCart(cart);
            return;
        }
    }

    cart.products.push({ product_id: productId, quantity: 1 });
    saveCart(cart);
}

// Ajouter un menu au panier
function addMenuToCart(menuId)
{
    const cart = getCart();

    for(const item of cart.menus)
    {
        if(item.menu_id === menuId)
        {
            item.quantity = item.quantity + 1;
            saveCart(cart);
            return;
        }
    }

    cart.menus.push({ menu_id: menuId, quantity: 1 });
    saveCart(cart);
}

// Supprimer un produit du panier
function removeProductFromCart(productId)
{
    const cart = getCart();

    for(const item of cart.products)
    {
        if(item.product_id === productId)
        {
            item.quantity = item.quantity - 1;

            if(item.quantity === 0)
            {
                const index = cart.products.indexOf(item);
                cart.products.splice(index, 1);
            }

            saveCart(cart);
            return;
        }
    }
}

// Supprimer un menu du panier
function removeMenuFromCart(menuId)
{
    const cart = getCart();

    for(const item of cart.menus)
    {
        if(item.menu_id === menuId)
        {
            item.quantity = item.quantity - 1;

            if(item.quantity === 0)
            {
                const index = cart.menus.indexOf(item);
                cart.menus.splice(index, 1);
            }

            saveCart(cart);
            return;
        }
    }
}