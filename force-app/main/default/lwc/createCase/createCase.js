import { LightningElement, wire } from 'lwc';
import { getObjectInfo } from 'lightning/uiObjectInfoApi';
import { getPicklistValues } from 'lightning/uiObjectInfoApi';
import { createRecord } from 'lightning/uiRecordApi';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import findAccount from '@salesforce/apex/CaseFindAccAndContact.findAccount';
import findContact from '@salesforce/apex/CaseFindAccAndContact.findContact';
import CASE_OBJECT from '@salesforce/schema/Case';
import PRIORITY_FIELD from '@salesforce/schema/Case.Priority';
import STATUS_FIELD from '@salesforce/schema/Case.Status';
import TYPE_FIELD from '@salesforce/schema/Case.Type';

export default class CreateCase extends LightningElement {
    subject = '';
    description = '';
    priority = '';
    status = '';
    type = '';
    accountId = '';
    contactId = '';
    priorityOptions = [];
    statusOptions = [];
    typeOptions = [];
    accountName = '';
    contactName = '';
    accountOptions = [];
    contactOptions = [];   

    @wire(getObjectInfo, { objectApiName: CASE_OBJECT })
    caseObjectInfo;
    
    @wire(getPicklistValues, {
        recordTypeId: '$caseObjectInfo.data.defaultRecordTypeId',
        fieldApiName: PRIORITY_FIELD
    })
    wiredPriority({ data, error }) {
        if (data) {
            this.priorityOptions = data.values;
        } else if (error) {
            // eslint-disable-next-line no-console
            console.error('Error getting Priority picklist values:', error);
        }
    }

    @wire(getPicklistValues, {
        recordTypeId: '$caseObjectInfo.data.defaultRecordTypeId',
        fieldApiName: STATUS_FIELD
    })
    wiredStatus({ data, error }) {
        if (data) {
            this.statusOptions = data.values;
        } else if (error) {
            // eslint-disable-next-line no-console
            console.error('Error getting Status picklist values:', error);
        }
    }

    @wire(getPicklistValues, {
        recordTypeId: '$caseObjectInfo.data.defaultRecordTypeId',
        fieldApiName: TYPE_FIELD
    })
    wiredType({ data, error }) {
        if (data) {
            this.typeOptions = data.values;
        } else if (error) {
            // eslint-disable-next-line no-console
            console.error('Error getting Type picklist values:', error);
        }
    }

    priorityChangeHandler(event){
        this.priority = event.detail.value;
    }
    statusChangeHandler(event){
        this.status = event.detail.value;
    }   
    typeChangeHandler(event){
        this.type = event.detail.value;
    }
    
    subjectChangeHandler(event){
        this.subject = event.detail.value;
    }
    descriptionChangeHandler(event){
        this.description = event.detail.value;
    }   
    accountNameChangeHandler(event){
        this.accountName = event.detail.value;
    }
    searchAccountHandler(){
        // eslint-disable-next-line no-console
        console.log('Searching for account: ' + this.accountName);

        findAccount({ searchKey: this.accountName })
            .then((result) => {
                this.accountOptions = result;
        })
        .catch((error) => {
            // eslint-disable-next-line no-console
            console.error('Error searching for account:', error);
        })
    }
    selectAccountHandler(event){
        const accountId = event.currentTarget.dataset.id;
        this.accountId = accountId;
        console.log('Selected account: ' + accountId);  
    }
    searchContactHandler(){
        // eslint-disable-next-line no-console
        console.log('Searching for contact: ' + this.contactName);   
        findContact({ searchKey: this.contactName })
        .then((result) => {
            this.contactOptions = result;
        })
        .catch((error) => {
            // eslint-disable-next-line no-console
            console.error('Error searching for contact:', error);
        }); 
    }
    contactNameChangeHandler(event){
        this.contactName = event.detail.value;
    }   
    selectContactHandler(event){
        const contactId = event.currentTarget.dataset.id;
        this.contactId = contactId;
        console.log('Selected contact: ' + contactId);  
    }   

    createCaseHandler(){
        const fields =  {
            Subject: this.subject,
            Description: this.description,
            Priority: this.priority,
            Status: this.status,
            Type: this.type,
            AccountId: this.accountId,
            ContactId: this.contactId 
        };

        createRecord({
            apiName: CASE_OBJECT.objectApiName,
            fields
        })
        .then((record) => {
            this.recordId = record.id;
            // eslint-disable-next-line no-console
            console.log('Case created: ' + record.id);
            this.dispatchEvent(
                new ShowToastEvent({
                    title: 'Success',
                    message: 'Case created',
                    variant: 'success'
                })
            );
        })
        .catch((error) => {
            // eslint-disable-next-line no-console
            console.error('Error creating case:', error);
            this.dispatchEvent(
                new ShowToastEvent({
                    title: 'Error creating case',
                    message: error?.body?.message || (Array.isArray(error?.body) ? error.body.map(e => e.message).join(', ') : 'Unknown error'),
                    variant: 'error'
                })
            );
        }); 
    }

}
