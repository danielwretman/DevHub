import { LightningElement } from 'lwc';
import logoResource from '@salesforce/resourceUrl/tractor'; 



export default class HelloLwcIf extends LightningElement {

    svgUrl = logoResource

    showDetails = false;
    showSummary = false; 

    showDetailsHandler(){
        this.showDetails = true;
        this.showSummary = false;
    }
    showSummaryHandler(){
        this.showDetails = false; 
        this.showSummary = true; 
    }
    hideAllHandler(){
        this.showDetails = false; 
        this.showSummary = false; 
    }

}