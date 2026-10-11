import java.util.Scanner;

public class problem1 {
    public static void main(String[] args) {
        Scanner input = new Scanner(System.in);
        //Ask the user for input of Pay Rate//
        System.out.print("Enter Pay Rate in Pesos per hour: ");
        double payRate = input.nextDouble();
        //Employee Type Code//
        System.out.println("F for Full Time, P for Part Time");
        String employment = input.next();
        String upperEmployment = employment.toUpperCase();
        //Region Code//
        System.out.println("M for Metro Manaila or R for other Regions");
        String region = input.next();
        String upperRegion = region.toUpperCase();
        //Hours of Work//
        System.out.print("Enter Hours Worked: ");
        double hoursWorked = input.nextDouble();
        //If statements//
        double grossPay;

        System.out.println("Calculation of the Salary, GrossPay and Net Pay");
        if (hoursWorked <= 40) { //Regular Pay//
            grossPay = payRate * hoursWorked;
            System.out.println("Regular Pay");
            System.out.println("Gross Pay: " + grossPay);
        } else { //Overtime Pay//
            grossPay = (payRate * 40) + ((hoursWorked - 40) * payRate * 1.5);
            System.out.println("Overtime Pay");
            System.out.println("Gross Pay: " + grossPay);
        }

        double tax = 0;
        double netPay;

        if (upperEmployment.equals("F") && upperRegion.equals("M")) { //Full Time Metro Manila//
            tax = grossPay * 0.10;
            netPay = grossPay - tax;
            System.out.println("Net Pay: " + netPay);
        } else if (upperEmployment.equals("F") && upperRegion.equals("R")) { //Full Time Other Regions//
            tax = grossPay * 0.07;
            netPay = grossPay - tax;
            System.out.println("Net Pay: " + netPay);
        } else if (upperEmployment.equals("P") && upperRegion.equals("M")) { //Part Time Metro Manila//
            tax = grossPay * 0;
            netPay = grossPay - tax;
            System.out.println("Net Pay: " + netPay);
        } else if (upperEmployment.equals("P") && upperRegion.equals("R")) { //Part Time Other Regions//
            tax = grossPay * 0;
            netPay = grossPay - tax;
            System.out.println("Net Pay: " + netPay);
        } else {
            System.out.println("Invalid input for employment type or region.");
        }
        
        //Final Results//
        System.out.println("Tax that is reducted from Gross Pay");
        System.out.println("Tax: " + tax);
        input.close();
    }
}