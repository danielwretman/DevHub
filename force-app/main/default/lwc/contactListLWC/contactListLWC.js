import { LightningElement } from 'lwc';

export default class ContactList extends LightningElement {
    contacts =[
        {Id: '1', Name: 'John Doe', Email: 'john@example.com'},
        {Id: '2', Name: 'jane Smith', Email: 'jane@example.com'}];

        selectedContactId;

        handleContactSelect(event){
            this.selectedContactId = event.detail;
        }
}