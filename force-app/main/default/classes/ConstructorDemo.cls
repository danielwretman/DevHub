public class ConstructorDemo {

    public String brand;
    public Integer year;
    
    // Constructor with parameters, the name of the constructor must be the same as the class name
    public ConstructorDemo(String brandName, Integer modelYear) {
        brand = brandName;
        year = modelYear;
    }
    
    // No-argument constructor, here used to initalize the class variables
    public ConstructorDemo() {
        brand = 'default';
        year = null; // or use a default integer value, e.g., 0
    }
}

/*
// Skapa ett nytt objekt med konstruktorn

Car myCar = new Car('Volvo', 2022);
System.debug(myCar.brand); // Skriver ut 'Volvo'

System.debug(myCar.year); // Skriver ut 2022
Car myCar2 = new Car();
System.debug(myCar2.brand); //will be default
System.debug(myCar2.year); //will be undefined
  
 
a constructor always has the same name as the class, it is invoked when the class is called to create a new object. 
a constructor does not have any return type. it is possible to have several constructors in one class initiating 
the object differently depending on input. preferably the instance variables in the class (brand and year below) 
should be private, accessing externally them should be done using the constructor, this is because we want to 
validate the input and this can only be done in a method.

Constructors används för att:
*Initiera objekt med rätt värden direkt
*Göra koden tydligare och säkrare
*Tvinga fram att viktiga data alltid anges
*Möjliggöra olika sätt att skapa objekt
*Automatisera logik vid objektets skapande
*Detta leder till mer robust, lättläst och underhållbar kod.

 */