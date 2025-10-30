/**
 * Hiển thị Tooltip ở chế độ View as: Compact List
 */
class LibraryTooltip {
    constructor() {
        this.tooltipElement = null;
        this.appContainer = document.querySelector(".app-container");
        this.currentView = "";
    }
    /* Khởi tạo */
    init() {
        this.tooltipElement = document.createElement("div");
        this.tooltipElement.className = "library-tooltip";
        this.appContainer.appendChild(this.tooltipElement);

        // Khi di chuột VÀO tooltip
        this.tooltipElement.addEventListener("mouseover", () => {
            this.hide();
        });

        // Khi di chuột RA KHỎI tooltip, ẩn nó đi
        this.tooltipElement.addEventListener("mouseout", () => {
            this.hide();
        });

        // Theo dõi chế độ xem hiện tại
        document.addEventListener("library:view-changed", (e) => {
            this.currentView = e.detail.view;
            this.hide();
        });
    }

    /* Hiển thị Tooltip */
    show(targetItem) {
        // Chỉ hiển thị tooltip nếu đang ở chế độ "Compact Grid"
        if (this.currentView !== "view-compact-grid") {
            return;
        }

        // Lấy dữ liệu từ targetItem
        const titleEl = targetItem.querySelector(".item-title");
        const subtitleEl = targetItem.querySelector(".item-subtitle-default");

        if (!titleEl || !subtitleEl) return;

        const titleHTML = titleEl.innerHTML;
        const subtitleText = subtitleEl.textContent;
        const isPinned = targetItem.dataset.pinned === "true";
        const isPlaying = targetItem.classList.contains("playing");
        const isPaused = targetItem.classList.contains("paused");

        // Xây dựng trạng thái cho tooltip
        const titleClass = isPlaying || isPaused ? "active-state" : "";
        const pinIcon = isPinned
            ? '<i class="fas fa-thumbtack item-pin-icon"></i>'
            : "";
        const speakerIconHTML =
            isPlaying && !isPaused
                ? '<i class="fas fa-volume-up speaker-icon"></i>'
                : "";

        // Xây dựng HTML cho tooltip
        this.tooltipElement.innerHTML = `
            <div class="item-info">
                <div class="item-details">
                    <div class="item-title ${titleClass}">${titleHTML}</div>
                    <div class="item-subtitle-default">
                        ${pinIcon}
                        <span>${subtitleText}</span>
                    </div>
                </div>
                ${speakerIconHTML}
            </div>`;

        // Tính toán vị trí
        const targetRect = targetItem.getBoundingClientRect();
        const containerRect = this.appContainer.getBoundingClientRect();

        // Ẩn tạm để đo kích thước
        this.tooltipElement.style.visibility = "hidden";
        this.tooltipElement.classList.add("show");
        const tooltipRect = this.tooltipElement.getBoundingClientRect();

        // Tính toán vị trí (căn giữa dọc, bên phải)
        let top =
            targetRect.top + targetRect.height / 2 - tooltipRect.height / 2;
        let left = targetRect.right + 8; // 8px khoảng cách

        // Đảm bảo không bị tràn ra ngoài container (viewport)
        if (top < containerRect.top) {
            top = containerRect.top;
        } else if (top + tooltipRect.height > containerRect.bottom) {
            top = containerRect.bottom - tooltipRect.height;
        }

        // Chuyển đổi về vị trí absolute so với appContainer
        top = top - containerRect.top;
        left = left - containerRect.left;

        // Áp dụng vị trí và hiển thị
        this.tooltipElement.style.top = `${top}px`;
        this.tooltipElement.style.left = `${left}px`;
        this.tooltipElement.style.visibility = "visible";
    }

    /* Ẩn Tooltip */
    hide() {
        this.tooltipElement.classList.remove("show");
    }
}

export default LibraryTooltip;
