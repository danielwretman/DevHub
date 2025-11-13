// Use .apex files to store anonymous Apex.
// You can execute anonymous Apex in VS Code by selecting the
//     apex text and running the command:
//     SFDX: Execute Anonymous Apex with Currently Selected Text
// You can also execute the entire file by running the command:
//     SFDX: Execute Anonymous Apex with Editor Contents

//string tempvar = 'Enter_your_name_here';
//System.debug('Hello World!');
//System.debug('My name is ' + tempvar);

// Skapa en Account

Map<String, Object> values = new Map<String, Object>{
    'Name' => 'Testbolaget AB',
    'Phone' => '0123-456789'
};
Id accId = DynamicSObjectService.createRecord('Account', values);

// Hämta telefonnummer på Account
Object phone = DynamicSObjectService.getFieldValue('Account', accId, 'Phone');
System.debug('Telefonnummer: ' + phone + ' account id: ' +accId);

// Lista alla fältnamn på Contact
List<String> contactFields = DynamicSObjectService.getFieldNames('Contact');
System.debug('Contact-fält: ' + contactFields);

List<String> allObjects = SchemaSObjectUtility.getAllObjectApiNames();
System.debug(allObjects);

List<String> allFields = SchemaSObjectUtility.getAllFieldApiNames('Account');
System.debug('All account fields: '+allFields);

List<SObject> records = SchemaSObjectUtility.getRecords( 'Account',new List<String>{'Id', 'Name'}, 5);
System.debug('records' +records);
for (SObject rec : records) {
    System.debug('records' +rec);
}

SchemaSObjectUtility.updateFieldValue('Account', 001gK00000Nc02HQAR, 'Phone', '0123-999999');