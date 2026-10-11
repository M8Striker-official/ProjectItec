package Practice;

public class Car {

    private String maker;
    private String model;
    private int year;
    private String color;
    private double price;

    Car(String maker, String model, int year, String color, double price){
        this.maker = maker;
        this.model = model;
        this.year = year;
        this.color = color;
        this.price = price;
    }

    String getMaker(){
        return this.maker;
    }
    String getModel(){
        return this.model;
    }
    int getYear(){
        return this.year;
    }
    String getColor(){
        return this.color;
    }
    double getPrice(){
        return this.price;
    }

    void drive(){
        System.out.println("You're driving a car with "+this.maker+" and a model of "+this.model+" and its color is "+this.color+". The price is "+this.price);
    }
    void stop(){
        System.out.println("You stopped the car");
    }
    
    void setColor(String color){
        this.color = color;
    }
    void setPrice(double price){
        if (price <= 0){
            System.out.println("Price can't be below zero.");
        } else {
            this.price = price;
        }
    }
}
