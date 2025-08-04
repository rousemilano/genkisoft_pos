/** @odoo-module **/

import { patch } from "@web/core/utils/patch";
import { ControlButtons } from "@point_of_sale/app/screens/product_screen/control_buttons/control_buttons";
import { DynamicCurrencyFilter } from "@gs_pos_bcv_rate/js/bcv_rate_list"; 
import { useService } from "@web/core/utils/hooks"; 


patch(ControlButtons.prototype, {
    setup() {
        super.setup(); 
        this.dialog = useService("dialog"); 
    },
    async onClickCurrencyFilter() {
        try {
            this.dialog.add(DynamicCurrencyFilter, {
                title: "Tasas de Cambio",
            });
        } catch (e) {
            console.error("ERROR al abrir el modal:", e);
            this.env.services.notification.add(`Error al mostrar las tasas: ${e.message}`, {
                type: "danger",
                sticky: true,
            });
        }
    },
});