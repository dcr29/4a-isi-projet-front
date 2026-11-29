requireLogin();

async function loadOrders()
{
    const container = document.getElementById("orders-list");

    const response = await fetch(API_URL + "/orders", {
        headers: { "Authorization": "Bearer " + localStorage.getItem("token") }
    });

    if(response.status === 401)
    {
        handleExpiredSession();
        return;
    }
    if(response.status !== 200)
    {
        container.textContent = "Impossible de charger tes commandes";
        return;
    }

    const orders = await response.json();

    if(orders.length === 0)
    {
        container.textContent = "Tu n'as pas encore passé de commande";
        return;
    }

    const statusLabels = {
        pending: "En attente",
        completed: "Récupérée",
        cancelled: "Annulée",
        no_show: "Non récupérée"
    };

    for(const order of orders)
    {
        const card = document.createElement("div");
        card.classList.add("card");

        const title = document.createElement("h3");
        title.textContent = "Commande n°" + order.id + " - retrait le " + order.pickup_date;
        card.appendChild(title);

        const status = document.createElement("p");
        status.textContent = "Statut : " + statusLabels[order.status];
        card.appendChild(status);

        let total = 0;

        for(const item of order.products)
        {
            const line = document.createElement("p");
            line.textContent = item.product_name + " x " + item.quantity + " - " + (item.unit_price * item.quantity) + " €";
            card.appendChild(line);

            total = total + item.unit_price * item.quantity;
        }

        for(const item of order.menus)
        {
            const line = document.createElement("p");
            line.textContent = item.menu_name + " x " + item.quantity + " - " + (item.unit_price * item.quantity) + " €";
            card.appendChild(line);

            total = total + item.unit_price * item.quantity;
        }

        const totalLine = document.createElement("p");
        totalLine.textContent = "Total : " + total + " €";
        card.appendChild(totalLine);

        container.appendChild(card);
    }
}

loadOrders();