/** @odoo-module **/ 
import { Dialog } from "@web/core/dialog/dialog";
import { Component, useState,useRef, onWillStart, onMounted } from "@odoo/owl";
import { useService } from "@web/core/utils/hooks";


export class DynamicCurrencyFilter extends Component { 
    static components = { Dialog };
    static template = "gs_pos_bcv_rate.DynamicCurrencyFilterTemplate";
    static props = {
        title: { type: String, optional: true }, 
        close: Function,
    };
    setup() {
        this.state = useState({ 
            allCurrency: [],       
            filteredCurrency: [],  
            filterText: "",        
            isLoading: true,      
            error: null,
        });
        this.inputRef = useRef("input");
        this.orm = useService("orm");

        onWillStart(async () => {
            try {
                const currency = await this.orm.searchRead(
                    "res.currency",
                    [], 
                    ["id", "name", "symbol", "rate"]
                );
                this.state.allCurrency = currency;
                this.state.filteredCurrency = currency;
                this.state.isLoading = false;
                console.log("Todas las monedas cargadas:", currency);
            } catch (error) {
                console.error("Error al cargar monedas:", error);
                this.state.error = "No se pudieron cargar las monedas. " + (error.data?.message || error.message);
                this.state.isLoading = false;
            }
        });

        onMounted(async () =>{
            this.inputRef.el.style.backgroundColor = "#BBB2D2";
        });

        this.onFilterChange = (ev) => {
            const newFilterText = ev.target.value.toLowerCase();
            this.state.filterText = newFilterText; 
            this.state.filteredCurrency = this.state.allCurrency.filter(currency =>
                currency.name.toLowerCase().includes(newFilterText)
            );
        };

        this.clearFilter = () => {
            this.state.filterText = "";
            this.state.filteredCurrency = this.state.allCurrency;
        };
    }
    onClose() {
        this.props.close();
    }
}