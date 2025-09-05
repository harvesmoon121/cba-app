const getElm = (id) => {
    return document.getElementById(id);
};
export const clearErrors = (fields) => {
    for (const key of fields) {
        const elm = getElm(key);
        const elm_msg = getElm(`${key}_message`);

        if (elm.classList.contains('border-danger')) {
            elm.classList.toggle('border');
            elm.classList.toggle('border-danger');
        }
        // ===================
        if (elm_msg.classList.contains('text-danger')) {
            elm_msg.classList.toggle('text-danger');
        }
        elm_msg.hidden = true;
        elm_msg.innerHTML = "";
    };
};
export const setErrors = (errors, fields) => {
    for (const key of fields) {
        const elm = getElm(key);
        const elm_msg = getElm(`${key}_message`);
        if (errors?.[key]) {
            // ===================
            if (elm.classList.contains('border-danger') === false) {
                elm.classList.toggle('border');
                elm.classList.toggle('border-danger');
            }
            elm_msg.hidden = false;
            if (elm_msg.classList.contains('text-danger') === false) {
                elm_msg.classList.toggle('text-danger');
            }
            elm_msg.innerHTML = errors?.[key]?.message;
            continue;
        }
        elm_msg.hidden = true;
        if (elm_msg.classList.contains('text-danger')) {
            elm_msg.classList.toggle('text-danger');
        }
        // ===================
        if (elm.classList.contains('border-danger')) {
            elm.classList.toggle('border');
            elm.classList.toggle('border-danger');
        }
        elm_msg.innerHTML = "";
    };
};