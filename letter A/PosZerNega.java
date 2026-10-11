import java.util.Scanner;

public class PosZerNega {
    public static void main (String[] args) {
        Scanner input = new Scanner(System.in);

        int x;
        int numbers = 10;
        int positive_count = 0;
        int negative_count = 0;
        int zero_count = 0;

        System.out.println("Enter 10 numbers");
        for (x = 0; x < numbers; x++) {
            System.out.print("Enter "+(x+1)+ ": " );
            int num = input.nextInt();

            if (num > 0) {
                positive_count += 1;
            }
            if (num == 0) {
                zero_count += 1;
            }
            if (num < 0) {
                negative_count += 1;
            }
        }

        System.out.println("The Number of Positive Integers is: "+positive_count);
        System.out.println("The Number of Zeros is: "+zero_count);
        System.out.println("The Number of Negative Integers is: "+negative_count);
    }
}
