package Practice;

public class Main {
    public static void main(String[] args){
        Car myCar = new Car("Toyota", "Vios", 2016, "Orange", 1650000);
        Car myCar2 = new Car("BMW", "Sedan", 2023, "Black", 2450000);

        System.out.println("Maker: "+myCar.getMaker());
        System.out.println("Model: "+myCar.getModel());
        System.out.println("Model: "+myCar.getColor());
        System.out.println("Price: "+myCar.getPrice());
        System.out.println(" ");
        System.out.println("Maker: "+myCar2.getMaker());
        System.out.println("Model: "+myCar2.getModel());
        System.out.println("Model: "+myCar.getColor());
        System.out.println("Price: "+myCar2.getPrice());

        myCar.setColor("Red");
        myCar.setPrice(150000);

        myCar.drive();
        myCar2.drive();
        myCar.stop();

    

    }


}
