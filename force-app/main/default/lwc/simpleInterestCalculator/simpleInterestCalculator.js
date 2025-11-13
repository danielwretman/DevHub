import { LightningElement,track } from 'lwc';

export default class SimpleInterestCalculator extends LightningElement {
    
    @track currentOutput;
    principal;
    noOfYears;
    rateOfInterest;

    principalChangeHandler(event){
        this.principal = parseInt(event.target.value);
    }
    timeChangeHandler(event){
        this.noOfYears = parseInt(event.target.value);    
    }
    rateChangeHandler(event){
        this.rateOfInterest = parseInt(event.target.value);   
    }
    calculateSIHandler(){
        this.currentOutput = 'Simple Interest is : ' + (this.principal * this.noOfYears * this.rateOfInterest)/100;
    }
   
}