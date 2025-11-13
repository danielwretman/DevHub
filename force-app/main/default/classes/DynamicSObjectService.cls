public with sharing class DynamicSObjectService {

    // Skapa en ny post på valfritt objekt och sätt fältvärden
    public static Id createRecord(String objectApiName, Map<String, Object> fieldValues) {
        Schema.SObjectType objType = Schema.getGlobalDescribe().get(objectApiName);
        if (objType == null) {
            throw new IllegalArgumentException('Objektet finns inte: ' + objectApiName);
        }
        SObject newRecord = objType.newSObject();
        for (String fieldName : fieldValues.keySet()) {
            newRecord.put(fieldName, fieldValues.get(fieldName));
        }
        insert newRecord;
        return newRecord.Id;
    }

    // Hämta ett fältvärde från en post dynamiskt
    public static Object getFieldValue(String objectApiName, Id recordId, String fieldName) {
        String query = 'SELECT ' + fieldName + ' FROM ' + objectApiName + ' WHERE Id = :recordId';
        SObject record = Database.query(query);
        return record.get(fieldName);
    }

    // Lista alla fältnamn på ett objekt
    public static List<String> getFieldNames(String objectApiName) {
        Map<String, Schema.SObjectField> fields = Schema.getGlobalDescribe().get(objectApiName).getDescribe().fields.getMap();
        List<String> fieldNames = new List<String>();
        for (String fieldName : fields.keySet()) {
            fieldNames.add(fieldName);
        }
        return fieldNames;
    }
}