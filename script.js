document.addEventListener("DOMContentLoaded", () => {
    const isOrderPage = window.location.pathname.includes("order.html") || document.getElementById("submit-btn");

    if (isOrderPage) {
        emailjs.init("LipSasRQhP4XAnx52");

        const serviceID = "service_sv14dt7";
        const templateID = "template_odh7brd";

        function updateTotal() {
            const sizePrice = Number(document.querySelector("#size option:checked")?.dataset.price || 0);
            const cakePrice = Number(document.querySelector("#cake option:checked")?.dataset.price || 0);
            const frostingPrice = Number(document.querySelector("#frosting option:checked")?.dataset.price || 0);
            const toppingPrice = Number(document.querySelector("#toppings option:checked")?.dataset.price || 0);

            const total = sizePrice + cakePrice + frostingPrice + toppingPrice;
            const totalEl = document.getElementById("total");
            if (totalEl) {
                totalEl.textContent = `Total: $${total.toFixed(2)}`;
            }
        }

        function updatePreview() {
            const cakeSelected = document.querySelector("#cake option:checked");
            const frostingSelected = document.querySelector("#frosting option:checked");
            const toppingSelected = document.querySelector("#toppings option:checked");

            const cakePreview = document.getElementById("cake-preview");
            const frostingPreview = document.getElementById("frosting-preview");
            const toppingPreview = document.getElementById("toppings-preview");

            if (cakePreview) cakePreview.src = cakeSelected?.dataset.image || "";
            if (frostingPreview) frostingPreview.src = frostingSelected?.dataset.image || "";
            if (toppingPreview) toppingPreview.src = toppingSelected?.dataset.image || "";
        }

        function submitOrder() {
            const params = new URLSearchParams(window.location.search);
            const customerName = params.get("name") || "Guest";

            const orderData = {
                name: customerName,
                customer_name: customerName,
                customerName: customerName,
                customer: customerName,
                size: document.getElementById("size").selectedOptions[0].textContent,
                cake: document.getElementById("cake").selectedOptions[0].textContent,
                frosting: document.getElementById("frosting").selectedOptions[0].textContent,
                toppings: document.getElementById("toppings").selectedOptions[0].textContent,
                total: document.getElementById("total").textContent,
                message: `New cake order from ${customerName}.`
            };

            emailjs.send(serviceID, templateID, orderData)
                .then(() => {
                    alert(`Thank you, ${customerName}! Your order was submitted successfully.`);
                })
                .catch((error) => {
                    console.error("EmailJS error:", error);
                    alert("Failed to submit order.");
                });
        }

        const welcomeMessage = document.getElementById("welcome-message");
        if (welcomeMessage) {
            const params = new URLSearchParams(window.location.search);
            const customerName = params.get("name") || "Guest";
            welcomeMessage.textContent = `Hello, ${customerName}! Let's build your cake.`;
        }

        document.querySelectorAll("select").forEach(select => {
            select.addEventListener("change", () => {
                updateTotal();
                updatePreview();
            });
        });

        const submitBtn = document.getElementById("submit-btn");
        if (submitBtn) {
            submitBtn.addEventListener("click", submitOrder);
        }

        updateTotal();
        updatePreview();
    } else {
        const startButton = document.getElementById("start-order-btn");
        const customerNameInput = document.getElementById("customer-name");

        if (startButton && customerNameInput) {
            startButton.addEventListener("click", () => {
                const name = customerNameInput.value.trim();
                if (!name) {
                    alert("Please enter your name before ordering.");
                    return;
                }

                window.location.href = `order.html?name=${encodeURIComponent(name)}`;
            });
        }
    }
});