import './assets/bootstrap/js/bootstrap.min.js';

class Modal {
    constructor() {
        this.id = `modal-${new Date().getTime()}`;
        const element = this.createElement();
        this.element = element;
        this.body = element.body;
        this.title = element.title;
        // this.modal = element.modal;
        this.close = element.close;
        this.nModal = element.modal;
        this.footer = element.footer;
        this.modal = new bootstrap.Modal(element.modal);
        this.close.addEventListener("click", () => {
            this.modal.hide();
        });

    };

    loading() {

    }







    show(props) {
        this.title.innerHTML = props?.title ?? "";
        const closeable = (props?.closeable === undefined) ? true : props.closeable;
        const closeOnEscape = (closeable === false) ? false : (props?.closeOnEscape === undefined) ? true : props.closeOnEscape;
        this.close.hidden = !closeable;
        // console.log(closeOnEscape, closeable);
        const _content = props?.content ?? null;
        const _footer = props?.footer ?? null;

        if (typeof _content === "string") {
            this.body.innerHTML = _content;
        };

        if (
            _content instanceof Node ||
            _content instanceof HTMLElement
        ) {
            const _cont = (props?.clone === true) ? _content.cloneNode(true) : _content;
            this.body.innerHTML = "";
            this.body.append(_cont);
        };

        if (
            _footer instanceof Node ||
            _footer instanceof HTMLElement
        ) {
            this.footer.innerHTML = "";
            this.footer.append(_footer);
        };

        this.nModal.setAttribute("data-bs-keyboard", closeOnEscape);
        this.nModal.setAttribute("data-bs-backdrop", (closeOnEscape === false) ? "static" : true);
        this.modal.dispose();
        this.modal = new bootstrap.Modal(this.nModal);
        this.modal.show();
    };

    createElement() {
        const fragment = document.createDocumentFragment();
        const modal = document.createElement("div");
        modal.className = "modal fade";
        modal.id = this.id;
        modal.tabIndex = -1;
        modal.role = "dialog";
        modal.ariaHidden = true;

        const doc = document.createElement("div");
        doc.className = "modal-dialog modal-dialog-centered";
        doc.id = `${this.id}_doc`;
        doc.role = "document";

        const content = document.createElement("div");
        content.className = "modal-content text-white";
        content.id = `${this.id}_content`;
        content.style = "background-color: #1b1b1d !important;";

        const header = document.createElement("div");
        header.className = "modal-header border border-0";
        const title = document.createElement("h5");
        title.className = "modal-title";
        title.id = `${this.id}_title`;
        const close = document.createElement("h5");
        close.className = "close";
        close.id = `${this.id}_close`;
        close.role = "button";
        close.setAttribute('data-dismiss', "modal");
        close.innerHTML = "x";

        const body = document.createElement("div");
        body.className = "modal-body border border-0";
        body.id = `${this.id}_body`;
        body.style = "background-color: #1b1b1d !important;";
        const footer = document.createElement("div");
        footer.className = "modal-footer  border border-0";
        footer.id = `${this.id}_footer`;


        header.appendChild(title);
        header.appendChild(close);
        content.appendChild(header);
        content.appendChild(body);
        content.appendChild(footer);
        doc.appendChild(content);
        modal.appendChild(doc);
        fragment.appendChild(modal);

        return { modal, close, body, title, footer };
    };
}

export const modal = () => {
    return new Modal();
};

export const spinner = () => {
    const container = document.createElement("div");
    container.className = "d-flex justify-content-center";

    const spinner = document.createElement("div");
    spinner.className = "spinner-border";
    spinner.role = "status";

    const span = document.createElement("span");
    span.className = "sr-only";
    span.innerHTML = "Loading...";

   spinner.append(span);
   container.append(spinner);

   return container;
}