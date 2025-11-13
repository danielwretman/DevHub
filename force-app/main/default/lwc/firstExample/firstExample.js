import { LightningElement,track } from 'lwc'; //track decorator makes the property reactive so whenever the value of the property changes it will render the component

export default class FirstExample extends LightningElement {
    @track greeeting = 'World';  //variable containing the default word to be displayed in the component text box
    changeHandler(event){
        this.greeeting = event.target.value;
    }  
}