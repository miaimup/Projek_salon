
const GRAPHQL_URL = "http://localhost:4000/graphql";

async function getServices() {
    const container = document.getElementById("services");
    if (!container) return;

    const query = `
        query {
            services {
                id_service
                nama_service
                deskripsi
                gambar
                is_exclusive
                is_active
            }
        }
    `;

    try {
        container.innerHTML = "<p>Memuat layanan...</p>";

        const response = await fetch(GRAPHQL_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ query })
        });

        const result = await response.json();

        if (result.errors) {
            throw new Error(result.errors.map(e => e.message).join(", "));
        }

        const services = result.data.services.filter(
            service => service.is_active
        );

        if (!services.length) {
            container.innerHTML = "<p>Belum ada layanan tersedia.</p>";
            return;
        }

        container.innerHTML = services.map(service => {
            const imagePath = service.gambar
                ? `picture/${service.gambar}`
                : "picture/banner_salon.jpg";

            return `
                <div class="service-card"
                     data-service-id="${service.id_service}"
                     tabindex="0"
                     role="button"
                     aria-label="Lihat detail ${service.nama_service}">

                    <img src="${imagePath}"
                         alt="${service.nama_service}"
                         onerror="this.src='picture/banner_salon.jpg'">

                    <div class="service-overlay">
                        <h3>${service.nama_service}</h3>
                        ${service.is_exclusive
                            ? "<span>Layanan Eksklusif</span>"
                            : ""}
                    </div>
                </div>
            `;
        }).join("");

        // Klik kartu untuk membuka popup
        container.querySelectorAll(".service-card").forEach(card => {
            card.addEventListener("click", () => {
                const service = services.find(
                    item => item.id_service == card.dataset.serviceId
                );

                if (service) openServicePopup(service);
            });

            card.addEventListener("keydown", event => {
                if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    card.click();
                }
            });
        });

    } catch (error) {
        console.error("Gagal mengambil data layanan:", error);
        container.innerHTML = "<p>Gagal memuat layanan.</p>";
    }
}

function openServicePopup(service) {
    const imagePath = service.gambar
        ? `picture/${service.gambar}`
        : "picture/banner_salon.jpg";

    // Buat popup jika belum tersedia
    let modal = document.getElementById("serviceModal");

    if (!modal) {
        modal = document.createElement("div");
        modal.id = "serviceModal";
        modal.className = "service-modal";

        modal.innerHTML = `
            <div class="service-modal-content">
                <button class="modal-close" aria-label="Tutup">&times;</button>

                <h2 id="modalTitle"></h2>

                <div class="modal-body">
                    <img id="modalImage" alt="">

                    <div class="modal-description">
                        <h3>Deskripsi</h3>
                        <p id="modalDescription"></p>

                        <button id="modalBookButton">
                            Pesan sekarang
                        </button>
                    </div>
                </div>
            </div>
        `;

        document.body.appendChild(modal);

        modal.querySelector(".modal-close").addEventListener("click", closeServicePopup);

        modal.addEventListener("click", event => {
            if (event.target === modal) closeServicePopup();
        });
    }

    modal.querySelector("#modalTitle").textContent =
        service.nama_service;

    modal.querySelector("#modalImage").src = imagePath;
    modal.querySelector("#modalImage").alt = service.nama_service;

    modal.querySelector("#modalDescription").textContent =
        service.deskripsi || "Informasi layanan belum tersedia.";

    // Tombol menuju halaman booking dengan ID layanan
    modal.querySelector("#modalBookButton").onclick = () => {
        window.location.href =
            `booking.html?id_service=${encodeURIComponent(service.id_service)}`;
    };

    modal.classList.add("active");
    document.body.style.overflow = "hidden";
}

function closeServicePopup() {
    const modal = document.getElementById("serviceModal");

    if (modal) {
        modal.classList.remove("active");
        document.body.style.overflow = "";
    }
}

// Tutup popup dengan tombol Escape
document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeServicePopup();
});

document.addEventListener("DOMContentLoaded", getServices);
