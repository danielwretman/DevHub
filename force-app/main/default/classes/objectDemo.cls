public class objectDemo {
    
    public string make;  //if no access declaration on class variables, sf default to private
    public string model;
    public integer averageSpeed;
    
    public void display(){	//defining a method, when called, it execute and does something  and can if it has a
        // returntype, if it is void it does not report anything
        
        system.debug('make of the car'+make);
        system.debug('model of the car'+model);
        system.debug('average speed of the car'+averageSpeed);
    }
    
}

/*
to be done in execute anonymous
instantiating the class (here we create two objects of the type CarExample)

CarExample obj1 = new CarExample();  //creating an object
obj1.make = ‘BMW’;						//adding properties to the object
obj1.model = ‘525’;
obj1.averageSpeed = 100;

obj1.display();	//calling the display  method in the CarExample class for obj1

CarExample obj2 = new CarExample();
obj2.make = ‘Audi’;
obj2.model = ‘A7’;
obj2.averageSpeed = 110;

obj2.display();	//calling the display  method in the CarExample class for obj2
*/