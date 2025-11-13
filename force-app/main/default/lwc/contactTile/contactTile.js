import { LightningElement, api } from 'lwc';

export default class ContactTile extends LightningElement {
    @api contact;

    handleSelect(){
        const selectEvent = new CustomEvent('select', {
            detail: this.contact.Id
        });
        this.dispatchEvent(selectEvent);
    }
}