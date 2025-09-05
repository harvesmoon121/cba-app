class Field {
    constructor(id, rules, value, element) {
        this.id = id;
        this.rules = rules ?? {};
        this.value = null;

        this.handleOnInvalid = () => { };
        this.handleOnValid = () => { };

        this.element = this.findElement(element);
        this.setValue(value);
        
  
        if (this.element instanceof HTMLInputElement) {
            this.element.value = value;
            this.element.addEventListener("input", (e) => {
                this.setValue(e?.target?.value ?? e?.value);
            });
        };
        if (this.element instanceof HTMLTextAreaElement) {
            this.element.value = value;
            this.element.addEventListener("input", (e) => {
                this.setValue(e?.target?.value ?? e?.value);
            });
        };
        if (this.element instanceof HTMLSelectElement) {
            this.element.value = value;
            this.element.addEventListener("change", (e) => {
                this.setValue(e?.target?.value ?? e?.value);
            });

        };
       
    };

    findElement(value) {
        if (value instanceof HTMLElement) {
            return value;
        };
        if (typeof value === "function") {
            const _value = value(this.id);
            return (_value instanceof HTMLElement) ? _value : undefined;
        };
        if (typeof value === "string") {
            return document.getElementById(this.id);
        };
        return undefined;
    };


    setValue(value) {

        this.value = value;
    };

    async validate(formValues) {
        const rules = this.rules;
        if (rules?.required === true) {
            const error = (!this.value) ? { type: "required", message: "This field is required.", element: this.element, value: this.value } : false;
            if (error !== false) {
                return error;
            };
        };
        if (rules?.validation) {
            return await this.validation(rules?.validation, formValues);
        };
        return false;
    };

    async validation(val, formValues) {
        if (typeof val === "function") {
            const error = await val(this.value, formValues);
            console.log(error);
            return (typeof error === "string") ? { type: "validation", message: error, element: this.element, value: this.value } : false;
        };
        if (typeof val !== "object") {
            return false;
        };
        for (const [key, method] of Object.entries(val)) {
            if (typeof method === "function") {
                const error = await method(this.value, formValues);
                if (error !== false) {
                    return (typeof error === "string") ? { type: key, message: error, element: this.element, value: this.value } : false;
                };
            };
        };
        return false;
    };
};
// =============================================================================================================== //



export class Form {
    constructor(ids, defaultValues, setElement) {
        this.fields = {};
        this.formValues = {};
        this.defaultValues = defaultValues || {};
        for (const id of ids) {
            this.fields[id[0]] = new Field(id[0], id?.[1], defaultValues?.[id[0]] ?? null, id?.[2] ?? setElement);
        };
    };

    getFields() {
        return Object.keys(this.fields);
    };

    setFormValues() {
        const formValues = {};
        for (const [key, field] of Object.entries(this.fields)) {
            formValues[key] = field.value;
        };
        this.formValues = formValues;
        return formValues;
    };

    async validate() {
        const errors = {};
        const formVal = this.setFormValues();
        for (const [key, field] of Object.entries(this.fields)) {
            const error = await field.validate(formVal);
            if (typeof error === "object") {
                errors[key] = error;
            };
        }
        return errors;
    };

    async handleSubmit(onValid, onError) {
        const errors = await this.validate();
        const _onValid = (typeof onValid === "function") ? onValid : () => { };
        const _onError = (typeof onError === "function") ? onError : () => { };
        if (Object.keys(errors).length > 0) {
            _onError(errors, this.formValues);
            return;
        };
        _onValid(this.formValues);
    };
};
// =============================================================================================================== //

