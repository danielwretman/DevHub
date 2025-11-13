import { LightningElement, track } from 'lwc';
import logoResource from '@salesforce/resourceUrl/tractor';

export default class ShapeCalculator extends LightningElement {
    @track currentOutput;
    side;
    width;
    hight;
    diagonal1;
    diagonal2;
    svgUrl = logoResource;

    sideChangeHandler(event){
        this.side = parseInt(event.target.value);
    }   
    widthChangeHandler(event){
        this.width = parseInt(event.target.value);
    }   
    hightChangeHandler(event){
        this.hight = parseInt(event.target.value);
    }   
    diagonal1ChangeHandler(event){
        this.diagonal1 = parseInt(event.target.value);
    }       
    diagonal2ChangeHandler(event){
        this.diagonal2 = parseInt(event.target.value);
    }       
    calculateSqAreaHandler(){
        const s = this.side;
        this.currentOutput = 'Area of Square is : ' + (s * s);
    }   
    calculateRecAreaHandler(){
        const w = this.width;
        const h = this.hight;
        this.currentOutput = 'Area of Rectangle is : ' + (w * h);
    }       
    calculateRhAreaHandler()
    {
        const d1 = this.diagonal1;
        const d2 = this.diagonal2;
        this.currentOutput = 'Area of Rhombus is : ' + (d1*d2)/2;
    }
}