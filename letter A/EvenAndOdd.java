import java.util.Scanner;

public class EvenAndOdd {
    public static void main (String[] args) {
        Scanner input = new Scanner(System.in);
        int x;
        int numbers = 10;
        int even_count = 0;
        int odd_count = 0;

        System.out.println("Enter 10 numbers");
        for (x = 0; x < numbers; x++) {
            System.out.print("Enter "+(x+1)+ ": ");
            int num = input.nextInt();

            if (num % 2 == 0) {
                even_count+=1;
            } else {
                odd_count+=1;
            }
        }

        System.out.println("The Number of Even is: "+even_count);
        System.out.println("The Number of Odd is: "+odd_count);
    }
}
